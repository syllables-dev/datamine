from extract.binary.machine import Machine

heap_base = 0x6000_0000_0000
heap_span = 1 << 44
heap_block = 1 << 20
placeholder_base = 0x5000_0000_0000
placeholder_span = 0x1000_0000_0000


class Placeholders:
    def __init__(self):
        self.names = {}

    def fresh(self, name):
        number = len(self.names) + 1
        self.names[number] = name
        return placeholder_base + (number << 20)

    def describe(self, value):
        if placeholder_base <= value < placeholder_base + placeholder_span:
            name = self.names.get((value - placeholder_base) >> 20)
            if name:
                return "{" + name + "}"
        return "{?}"


class Heap:
    def __init__(self):
        self.blocks = 0

    def allocate(self, emulator):
        self.blocks += 1
        address = heap_base + self.blocks * heap_block
        emulator.map(address, 0x20000)
        return address

    @staticmethod
    def contains(value):
        return heap_base <= value < heap_base + heap_span


class Emulator(Machine):
    def __init__(self, memory, placeholders):
        super().__init__(memory.read_rebased)
        for register in range(29):
            self.set_reg(register, placeholders.fresh(f"arg{register}"))
