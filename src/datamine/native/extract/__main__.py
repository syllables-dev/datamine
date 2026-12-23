import argparse
import json
import os

from extract.catalog.regress import compare
from extract.catalog.snapshot import read_snapshot
from extract.files import Workspace, write_json
from extract.pipeline import Pipeline, symbol_images


def all_strings(workspace):
    return {text for strings in workspace.read("inventory").values() for text in strings}


def symbol_texts(workspace):
    texts = {}
    for image in symbol_images:
        path = workspace.symbols(image)
        if os.path.exists(path):
            with open(path, errors="replace") as handle:
                texts[image] = handle.read()
    return texts


def run(arguments):
    Pipeline(arguments.cache, arguments.out, arguments.apps, arguments.flags).run()


def regress(arguments):
    workspace = Workspace(arguments.out)
    report = compare(read_snapshot(arguments.previous), read_snapshot(workspace.snapshot), all_strings(workspace), symbol_texts(workspace))
    write_json(arguments.report, report)
    print(json.dumps({key: len(value) for key, value in report.items()}))


def main():
    parser = argparse.ArgumentParser(prog="extract")
    commands = parser.add_subparsers(required=True)
    run_command = commands.add_parser("run")
    run_command.add_argument("cache")
    run_command.add_argument("out")
    run_command.add_argument("apps", nargs="*")
    run_command.add_argument("--flags")
    run_command.set_defaults(handler=run)
    regress_command = commands.add_parser("regress")
    regress_command.add_argument("previous")
    regress_command.add_argument("out")
    regress_command.add_argument("report")
    regress_command.set_defaults(handler=regress)
    arguments = parser.parse_args()
    arguments.handler(arguments)


if __name__ == "__main__":
    main()
