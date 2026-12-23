from extract.metadata.runner import run_getter
from extract.metadata.swiftmeta import SwiftMetadata, coding_key_protocol, raw_representable_protocol

getter_steps = 5000


def string_value(target, getter, case):
    runner = run_getter(target, getter, case, getter_steps)
    return runner.string(runner.reg(0), runner.reg(1)) if runner else None


def raw_value(target, getter, case):
    runner = run_getter(target, getter, case, getter_steps)
    if not runner:
        return None
    value = runner.string(runner.read64(runner.result), runner.read64(runner.result + 8))
    return value if value is not None else runner.string(runner.reg(0), runner.reg(1))


def coding_keys(target):
    meta = SwiftMetadata(target.memory, target.image)
    rows, failures = [], []
    for conformance in meta.conformances_to(coding_key_protocol):
        getter = meta.getter_witness(conformance, "11stringValue")
        if getter is None and len(conformance["witnesses"]) > 2:
            getter = conformance["witnesses"][2][1]
        cases = meta.conformance_enum_cases(conformance)
        if not cases or getter is None:
            failures.append({"type": conformance["type_name"], "reason": "no enum cases or getter"})
            continue
        payload_cases, empty_cases, names = cases
        if payload_cases:
            failures.append({"type": conformance["type_name"], "reason": "payload cases"})
            continue
        keys = [string_value(target, getter, case) for case in range(empty_cases)]
        swift_names = names[:empty_cases] if len(names) >= empty_cases else names
        rows.append({
            "type": conformance["type_name"],
            "cases": swift_names,
            "keys": keys,
            "renamed": {name: key for name, key in zip(swift_names, keys) if key and name != key},
            "unresolved": [name for name, key in zip(swift_names, keys) if key is None],
        })
    return rows, failures


def raw_values(target):
    meta = SwiftMetadata(target.memory, target.image)
    rows = []
    for conformance in meta.conformances_to(raw_representable_protocol):
        getter = meta.getter_witness(conformance, "8rawValue")
        cases = meta.conformance_enum_cases(conformance)
        if not cases or getter is None:
            continue
        payload_cases, empty_cases, names = cases
        if payload_cases or not empty_cases or empty_cases > 512:
            continue
        values = [raw_value(target, getter, case) for case in range(empty_cases)]
        if any(isinstance(value, str) for value in values):
            rows.append({"type": conformance["type_name"], "cases": names[:empty_cases], "values": values})
    return rows


def types_of(path, target):
    rows, failures = coding_keys(target)
    return {"image": path, "codingKeys": rows, "failures": failures, "enums": raw_values(target)}
