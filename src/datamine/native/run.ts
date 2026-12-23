import { cp, mkdir, rm } from "node:fs/promises";
import { parseArgs } from "node:util";

import { commitPath, reportsDir } from "@/config";
import {
  buildPath,
  catalogDir,
  device,
  regressionPath,
} from "@/datamine/native/config";
import { fetchMusicApp, fetchSharedCache } from "@/datamine/native/fetch";
import { json, readJson } from "@/lib/files";

import type { Build, Regression } from "@/datamine/native/types";

const extractorProject = Bun.fileURLToPath(new URL(".", import.meta.url));

class ExtractError extends Error {
  override readonly name = "ExtractError";
}

const extract = async (args: string[]) => {
  const process = Bun.spawn(
    [
      "uv",
      "run",
      "--project",
      extractorProject,
      "python",
      "-m",
      "extract",
      ...args,
    ],
    {
      cwd: extractorProject,
      stderr: "inherit",
      stdout: "inherit",
    }
  );
  if ((await process.exited) !== 0) {
    throw new ExtractError(
      `extract ${args[0]} exited with ${process.exitCode}`
    );
  }
};

const buildFromArgs = (): Build => {
  const { values } = parseArgs({
    options: {
      build: { type: "string" },
      ipsw: { type: "string" },
      released: { type: "string" },
      version: { type: "string" },
    },
  });
  const { build, ipsw, released, version } = values;
  if (!(build && ipsw && released && version)) {
    throw new ExtractError(
      "--build, --version, --released and --ipsw are required"
    );
  }
  return { build, ipsw, released, version };
};

const build = buildFromArgs();
const work = `${reportsDir}/native/${build.build}`;
const output = `${work}/output`;

await rm(work, { force: true, recursive: true });
await mkdir(output, { recursive: true });
const cache = await fetchSharedCache(build.ipsw, `${work}/cache`);
const apps = await fetchMusicApp(build.ipsw, device, `${work}/apps`);
await extract([
  "run",
  cache,
  output,
  ...apps.binaries,
  ...(apps.flags ? ["--flags", apps.flags] : []),
]);

const previous = await readJson<Build>(buildPath);
if (previous && (await Bun.file(`${catalogDir}/api.json`).exists())) {
  await extract(["regress", catalogDir, output, `${work}/regression.json`]);
  const changes = await readJson<Regression>(`${work}/regression.json`);
  await Bun.write(
    regressionPath,
    json({ from: previous, to: build, ...changes })
  );
} else {
  await rm(regressionPath, { force: true });
}
await rm(catalogDir, { force: true, recursive: true });
await cp(`${output}/snapshot`, catalogDir, { recursive: true });
await Bun.write(buildPath, json(build));
await Bun.write(commitPath, `iOS ${build.version} (${build.build})`);
console.log(
  `Extracted ${build.version} (${build.build})${previous ? ` after ${previous.build}` : ", first snapshot"}`
);
