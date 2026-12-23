import re

from capstone.arm64 import ARM64_OP_IMM

from extract.binary.arm64 import call_mnemonics, disassemble_one, indirect_branches, memory_address, operands, register_index, returns
from extract.binary.machine import Machine, page_size, stack_top, strip_signature
from extract.binary.swiftstring import decode_string, encode_small_string, long_string_words, string_operation

return_marker = 0x7E00_0000_0000
heap_start = 0x6000_0000_0000
placeholder_base = 0x5100_0000_0000
unknown_result_base = 0x5000_0000_0000
result_size = 64
once_done = 0xFFFF_FFFF_FFFF_FFFF
retain_call = re.compile(r"swift_(retain|bridgeObjectRetain|unknownObjectRetain)")
release_call = re.compile(r"(release|Release)")


class FunctionRunner(Machine):
    def __init__(self, target):
        super().__init__(target.memory.read)
        self.memory = target.memory
        self.image = target.image
        self.symbols = target.symbols
        self.map(return_marker, page_size)
        self.heap_next = heap_start
        self.decoded = {}
        self.call_strings = []
        for register in range(29):
            self.set_reg(register, placeholder_base + register * 0x1000)
        self.result = self.alloc(result_size)
        self.set_reg(8, self.result)

    def alloc(self, size):
        address = self.heap_next
        self.heap_next += (max(size, 64) + page_size - 1) & ~(page_size - 1)
        self.map(address, size)
        return address

    def string(self, low, high):
        return decode_string(self, low, high)

    def string_or_unknown(self, low, high):
        value = self.string(low, high)
        return value if value is not None else "{?}"

    def string_at(self, address):
        return self.string_or_unknown(self.read64(address), self.read64(address + 8))

    def make_string(self, text):
        small = encode_small_string(text)
        if small:
            return small
        data = text.encode("utf-8")
        buffer = self.alloc(len(data) + 0x40)
        self.uc.mem_write(buffer + 0x20, data + b"\0")
        return long_string_words(buffer, len(data))

    def instruction(self, address):
        if address not in self.decoded:
            readable = not heap_start <= address < stack_top
            data = self.memory.read(address, 4) if readable else None
            self.decoded[address] = disassemble_one(data, address)
        return self.decoded[address]

    def run(self, start, steps=20000):
        self.set_link_register(return_marker)
        pc = start
        for _ in range(steps):
            if pc == return_marker:
                return True
            instruction = self.instruction(pc)
            if instruction is None:
                return False
            pc = self.execute(instruction, pc)
        return False

    def first_register(self, instruction):
        return self.reg(register_index(operands(instruction)[0]))

    def execute(self, instruction, pc):
        mnemonic = instruction.mnemonic
        if mnemonic in returns:
            return strip_signature(self.link_register())
        if mnemonic in indirect_branches:
            return self.dispatch(strip_signature(self.first_register(instruction)), pc + 4, tail=True)
        if mnemonic in call_mnemonics:
            target = instruction.operands[0].imm if mnemonic == "bl" else strip_signature(self.first_register(instruction))
            self.set_link_register(pc + 4)
            return self.dispatch(target, pc + 4, tail=False)
        if mnemonic == "b" and instruction.operands and instruction.operands[0].type == ARM64_OP_IMM and not self.image.in_text(instruction.operands[0].imm):
            return self.dispatch(instruction.operands[0].imm, self.link_register(), tail=True)
        if mnemonic in ("ldraa", "ldrab"):
            self.load_authenticated(instruction)
            return pc + 4
        return self.execute_to_next(pc)

    def load_authenticated(self, instruction):
        location = memory_address(instruction, writeback=True)
        if location:
            base = strip_signature(self.reg(register_index(location[0])))
            self.set_reg(register_index(operands(instruction)[0]), self.read64(base + location[1]))

    def dispatch(self, target, return_address, tail):
        if target is None:
            return return_address
        if self.image.in_text(target):
            return target
        resolved = self.symbols.target(target)
        name = resolved[1] if isinstance(resolved, tuple) else self.symbols.get(resolved)
        if not name and isinstance(resolved, int) and self.image.in_text(resolved):
            return resolved
        if tail:
            return_address = strip_signature(self.link_register())
        return self.call_external(name, return_address)

    def call_external(self, name, return_address):
        if name in ("_swift_once", "_dispatch_once_f"):
            return self.run_once(return_address)
        if name in ("_swift_allocObject", "_swift_slowAlloc", "_malloc"):
            self.allocate(name)
            return return_address
        if "_allocateUninitializedArray" in name:
            self.allocate_array()
            return return_address
        if "_finalizeUninitializedArray" in name or self.string_call(name):
            return return_address
        if retain_call.search(name) or name.startswith("_objc_retain") or release_call.search(name):
            return return_address
        self.call_strings.append((name, self.string(self.reg(0), self.reg(1))))
        for register in range(8):
            self.set_reg(register, unknown_result_base + (len(self.call_strings) << 20) + register * 0x100)
        return return_address

    def run_once(self, return_address):
        token, function, context = self.reg(0), self.reg(1), self.reg(2)
        if self.read64(token) == once_done:
            return return_address
        self.write64(token, once_done)
        self.set_reg(0, context)
        self.set_link_register(return_address)
        return function

    def allocate(self, name):
        size = self.reg(1) if name == "_swift_allocObject" else self.reg(0)
        address = self.alloc(size if size < 1 << 20 else 64)
        if name == "_swift_allocObject":
            self.write64(address, self.reg(0))
        self.set_reg(0, address)

    def allocate_array(self):
        count = self.reg(0) if self.reg(0) < 4096 else 0
        buffer = self.alloc(32 + count * 64)
        self.write64(buffer + 16, count)
        self.write64(buffer + 24, count * 2)
        self.set_reg(0, buffer)
        self.set_reg(1, buffer + 32)

    def append_to_string_at(self, target, piece):
        low, high = self.make_string(self.string_at(target) + piece)
        self.write64(target, low)
        self.write64(target + 8, high)

    def string_call(self, name):
        operation = string_operation(name)
        if operation is None:
            return False
        if operation == "append":
            self.append_to_string_at(self.reg(20), self.string_or_unknown(self.reg(0), self.reg(1)))
        elif operation == "interpolate":
            self.append_to_string_at(self.reg(20), self.string_at(self.reg(0)))
        elif operation != "finish":
            low, high = self.make_string(self.string_result(operation))
            self.set_reg(0, low)
            self.set_reg(1, high)
        return True

    def string_result(self, operation):
        if operation == "begin":
            return ""
        if operation == "join":
            return self.joined()
        text = self.string_or_unknown(self.reg(0), self.reg(1))
        if operation == "concatenate":
            return text + self.string_or_unknown(self.reg(2), self.reg(3))
        return text.lower() if operation == "lowercase" else text.upper()

    def joined(self):
        separator = self.string_or_unknown(self.reg(0), self.reg(1))
        candidates = (self.read64(self.reg(20)), self.reg(20))
        array = next((candidate for candidate in candidates if 0 < self.read64(candidate + 16) < 256), None)
        if not array:
            return separator.join(["{?}"])
        return separator.join(self.string_at(array + 32 + 16 * index) for index in range(self.read64(array + 16)))


def run_getter(target, getter, case, steps):
    runner = FunctionRunner(target)
    slot = runner.alloc(16)
    runner.write64(slot, case)
    runner.set_reg(0, case)
    runner.set_reg(20, slot)
    return runner if runner.run(getter, steps) else None
