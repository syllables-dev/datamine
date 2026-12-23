import glob
import json
import os


def write_json(path, data, indent=1):
    with open(path, "w") as handle:
        json.dump(data, handle, indent=indent)


def read_json(path):
    with open(path) as handle:
        return json.load(handle)


class Workspace:
    stages = ("discover", "types", "resourcetypes", "properties", "modeltypes", "markers", "definitions", "featureflags", "apiuse", "inventory", "catalog", "pipeline")

    def __init__(self, directory):
        self.directory = directory
        self.snapshot = os.path.join(directory, "snapshot")
        os.makedirs(os.path.join(directory, "requests"), exist_ok=True)

    def path(self, stage):
        if stage not in self.stages:
            raise ValueError(f"unknown stage {stage}")
        return os.path.join(self.directory, f"{stage}.json")

    def read(self, stage):
        return read_json(self.path(stage))

    def write(self, stage, data, indent=1):
        write_json(self.path(stage), data, indent)

    def write_trace(self, target, data):
        write_json(os.path.join(self.directory, "requests", f"{os.path.basename(target)}.json"), data, indent=None)

    def traces(self):
        return [read_json(path) for path in sorted(glob.glob(os.path.join(self.directory, "requests", "*.json")))]

    def symbols(self, image):
        return os.path.join(self.directory, f"{image}.syms")
