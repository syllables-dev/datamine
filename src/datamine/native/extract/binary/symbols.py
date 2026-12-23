import os
import re
import struct
import subprocess

from extract.binary.arm64 import add_immediate, added_page_address, adr_offset, adrp_page, is_add_immediate, is_adr, is_adrp, is_adrp_to, is_load_immediate, load_offset

symbol_line = re.compile(r"^(0x[0-9a-f]+):\s+\(regular\)\s+(\S+)")


def read_symbols(path):
    with open(path, errors="replace") as handle:
        for line in handle:
            match = symbol_line.match(line.strip())
            if match:
                yield int(match.group(1), 16), match.group(2)


def text_symbols(image, path):
    return ((address, name) for address, name in read_symbols(path) if image.in_text(address))


def export_symbols(cache_dir, image, path):
    if not os.path.exists(path):
        cache = os.path.join(cache_dir, "dyld_shared_cache_arm64e")
        with open(path, "w") as handle:
            subprocess.run(["ipsw", "dyld", "symaddr", cache, "--image", image], stdout=handle, stderr=subprocess.DEVNULL, check=False)
    return path


class Symbols:
    def __init__(self, memory, symbol_files=()):
        self.memory = memory
        self.names = {}
        for path in symbol_files:
            for address, name in read_symbols(path):
                self.names.setdefault(address, name)
        self.targets = {}

    def get(self, address, default=""):
        return self.names.get(address, default)

    def target(self, address):
        if address not in self.targets:
            self.targets[address] = self.follow_stub(address)
        return self.targets[address]

    def follow_stub(self, address):
        data = self.memory.read(address, 16)
        if not data or len(data) < 16:
            return address
        first, second, third, _ = struct.unpack("<4I", data)
        if is_adrp_to(first, 1) and second & 0xFFC003FF == 0x91000021:
            selector = self.memory.cstring(added_page_address(first, second, address), 256)
            return ("import", "objc:" + selector)
        if is_adrp_to(first, 1) and second & 0xFFC003FF == 0xF9400021:
            reference = self.memory.load_pointer(adrp_page(first, address) + load_offset(second))
            if isinstance(reference, int):
                return ("import", "objc:" + self.memory.cstring(reference, 256))
        if is_adr(first) and second & 0xFF800000 == 0xD2800000 and third & 0xFF200000 == 0xCB000000:
            x16 = address + adr_offset(first)
            return x16 - (((second >> 5) & 0xFFFF) << ((third >> 10) & 0x3F))
        if is_adrp(first):
            page = adrp_page(first, address)
            if is_load_immediate(second):
                return self.memory.load_pointer(page + load_offset(second))
            if is_add_immediate(second):
                slot = page + add_immediate(second)
                return self.memory.load_pointer(slot + load_offset(third)) if is_load_immediate(third) else slot
        return address

    def name(self, address):
        target = self.target(address)
        if isinstance(target, tuple):
            return target[1]
        return self.names.get(target, "")
