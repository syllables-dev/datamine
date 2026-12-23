import struct

from unicorn import UC_ARCH_ARM64, UC_HOOK_MEM_FETCH_UNMAPPED, UC_HOOK_MEM_READ_UNMAPPED, UC_HOOK_MEM_WRITE_UNMAPPED, UC_MODE_ARM, UC_PROT_ALL, Uc, UcError
from unicorn.arm64_const import UC_ARM64_REG_LR, UC_ARM64_REG_PC, UC_ARM64_REG_SP, UC_ARM64_REG_X0, UC_ARM64_REG_X29

page_size = 0x10000
stack_top = 0x7F00_0000_0000
mapped_page_limit = 20000
mask64 = 0xFFFF_FFFF_FFFF_FFFF


def strip_signature(value):
    if value >> 48 and (value & 0xFFFF_FFFF_FFFF) < (1 << 40):
        return value & 0xFF_FFFF_FFFF
    return value


class Machine:
    def __init__(self, read_page):
        self.read_page = read_page
        self.uc = Uc(UC_ARCH_ARM64, UC_MODE_ARM)
        self.mapped = set()
        self.uc.hook_add(UC_HOOK_MEM_READ_UNMAPPED | UC_HOOK_MEM_WRITE_UNMAPPED | UC_HOOK_MEM_FETCH_UNMAPPED, self.on_unmapped)
        self.map(stack_top - 0x100000, 0x200000)
        self.uc.reg_write(UC_ARM64_REG_SP, stack_top)
        self.uc.reg_write(UC_ARM64_REG_X29, stack_top)

    def map(self, address, size=page_size):
        start = address & ~(page_size - 1)
        end = (address + size + page_size - 1) & ~(page_size - 1)
        for page in range(start, end, page_size):
            if page in self.mapped:
                continue
            self.uc.mem_map(page, page_size, UC_PROT_ALL)
            self.mapped.add(page)
            data = self.read_page(page, page_size)
            if data:
                self.uc.mem_write(page, data)

    def on_unmapped(self, uc, access, address, size, value, user):
        if address >= 1 << 48 or len(self.mapped) > mapped_page_limit:
            return False
        self.map(address)
        return True

    def reg(self, index):
        return self.uc.reg_read(UC_ARM64_REG_X0 + index)

    def set_reg(self, index, value):
        self.uc.reg_write(UC_ARM64_REG_X0 + index, value & mask64)

    def link_register(self):
        return self.uc.reg_read(UC_ARM64_REG_LR)

    def set_link_register(self, value):
        self.uc.reg_write(UC_ARM64_REG_LR, value)

    def sp(self):
        return self.uc.reg_read(UC_ARM64_REG_SP)

    def read(self, address, size):
        try:
            return bytes(self.uc.mem_read(address, size))
        except UcError:
            try:
                self.map(address, size)
                return bytes(self.uc.mem_read(address, size))
            except UcError:
                return None

    def read64(self, address):
        data = self.read(address, 8)
        return struct.unpack("<Q", data)[0] if data else 0

    def write64(self, address, value):
        try:
            self.map(address, 8)
            self.uc.mem_write(address, struct.pack("<Q", value & mask64))
        except UcError:
            pass

    def execute_one(self, address):
        try:
            self.uc.emu_start(address, address + 4, count=1)
            return True
        except UcError:
            return False

    def execute_to_next(self, address):
        try:
            self.uc.emu_start(address, mask64, count=1)
            return self.uc.reg_read(UC_ARM64_REG_PC)
        except UcError:
            return address + 4
