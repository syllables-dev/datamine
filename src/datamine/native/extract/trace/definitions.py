from collections import defaultdict

from extract.binary.callsites import call_sites
from extract.binary.swiftstring import decode_string, string_argument_registers
from extract.trace.walker import Walker

minimum_sites = 3
minimum_known_literals = 2
paths_per_site = 4


def literal_arguments(memory, registers):
    literals = []
    for low_register in string_argument_registers:
        low, high = registers.get(low_register), registers.get(low_register + 1)
        if low is None or high is None:
            continue
        text = decode_string(memory, low, high)
        if text:
            literals.append((low_register, text))
    return literals


def calls_with_literals(memory, image):
    calls = defaultdict(list)
    for site, callee, registers in call_sites(image):
        literals = literal_arguments(memory, registers)
        if literals:
            calls[callee].append((site, literals))
    return calls


def definition_targets(target, vocabulary):
    found = {}
    for callee, sites in calls_with_literals(target.memory, target.image).items():
        if not target.image.in_text(callee) or len(sites) < minimum_sites:
            continue
        literals = {text for _, arguments in sites for _, text in arguments}
        if len(literals & vocabulary) >= minimum_known_literals:
            found[callee] = sites
    return found


class DefinitionWalker(Walker):
    def __init__(self, target, constructors):
        super().__init__(target)
        self.constructors = constructors

    def step_call(self, emulator, instruction, mnemonic, function, record_site, depth):
        if depth or instruction.address != record_site or instruction.operands[0].imm not in self.constructors:
            super().step_call(emulator, instruction, mnemonic, function, record_site, depth)
            return
        texts = {f"x{low}": self.values.text(emulator, low) for low in string_argument_registers}
        self.results.append({register: text for register, text in texts.items() if text and "{" not in text})
        self.placeholder_registers(emulator, "definition")


def definitions(target, vocabulary):
    targets = definition_targets(target, vocabulary)
    walker = DefinitionWalker(target, targets)
    summary = []
    for callee, sites in targets.items():
        for site, _ in sites:
            function = target.image.function_at(site)
            blocks, paths = walker.graphs.paths_to_site(function, site, limit=paths_per_site)

            def run():
                for trail in paths:
                    walker.run_blocks(walker.new_emulator(), blocks, trail, function, site)

            merged = {}
            for arguments in walker.collect(run):
                merged.update(arguments)
            summary.append({"image": target.name, "constructor": hex(callee), "site": hex(site), "args": merged})
    return summary
