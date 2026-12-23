import { commitPath } from "@/config";
import { locale, reportsPath, targets, webDir } from "@/datamine/web/config";
import { extractApi } from "@/datamine/web/extract/api";
import { extractFlags } from "@/datamine/web/extract/flags";
import { extractLiterals } from "@/datamine/web/extract/literals";
import { extractStrings } from "@/datamine/web/extract/strings";
import { parsePrograms } from "@/datamine/web/programs";
import { commitMessage, compare } from "@/datamine/web/report";
import { crawl } from "@/datamine/web/scrape/crawl";
import { assignNames } from "@/datamine/web/scrape/names";
import { readPage } from "@/datamine/web/scrape/page";
import { findSourceMaps } from "@/datamine/web/scrape/sourcemaps";
import {
  localeKey,
  translationFiles,
} from "@/datamine/web/scrape/translations";
import {
  readAsset,
  readSnapshot,
  stableSources,
  writeSnapshot,
} from "@/datamine/web/snapshot";
import { fail } from "@/lib/annotations";
import { required } from "@/lib/expect";
import { json } from "@/lib/files";
import { get } from "@/lib/http";

import type { Report, Snapshot, Target } from "@/datamine/web/types";

const args = Bun.argv.slice(2);
const only = args
  .filter((arg) => arg.startsWith("--target="))
  .map((arg) => arg.slice("--target=".length));

const datamine = async (target: Target): Promise<Report | undefined> => {
  const origin = `https://${target.host}`;
  const dir = `${webDir}/${target.host}`;
  const previous = await readSnapshot(dir);
  const pageUrl = `${origin}${target.page}`;
  const page = readPage(await get(pageUrl), pageUrl);
  const { files, maps } = await findSourceMaps(
    origin,
    await crawl(origin, page.roots)
  );
  const translations = translationFiles(
    page.entry,
    files.get(page.entry) ?? ""
  );
  const stringsFile = required(
    translations.get(locale),
    `${locale} translations import`,
    page.entry,
    localeKey
  );
  const chunks = await assignNames(
    files,
    page.entry,
    previous?.manifest.chunks ?? {},
    (name) => readAsset(dir, name)
  );
  const sources = stableSources(files, chunks, translations);
  const programs = parsePrograms(sources);
  const { literals, tokens, version } = extractLiterals(programs, origin);
  const snapshot: Snapshot = {
    api: extractApi(programs, origin),
    flags: extractFlags(programs),
    literals,
    manifest: {
      chunks,
      entry: page.entry,
      fetchedAt: new Date().toISOString(),
      roots: page.roots,
      ...(version && { version }),
    },
    strings: extractStrings(
      await get(`${origin}/assets/${stringsFile}`),
      stringsFile
    ),
    tokens,
  };
  const { changed, leakedMaps } = await writeSnapshot(
    dir,
    snapshot,
    sources,
    maps,
    page.head,
    previous?.manifest
  );
  if (!changed) {
    console.log(`${target.host}: no changes (${page.entry})`);
    return;
  }
  return compare(target, previous, snapshot, leakedMaps);
};

const selected = targets.filter(
  (target) => only.length === 0 || only.includes(target.id)
);
const reports: Report[] = [];
let failed = 0;
for (const target of selected) {
  try {
    const report = await datamine(target);
    if (report) {
      reports.push(report);
    }
  } catch (error) {
    failed += 1;
    fail(
      target.host,
      error instanceof Error ? `${error.name}: ${error.message}` : String(error)
    );
  }
}
await Bun.write(reportsPath, json(reports));
if (reports.length > 0) {
  const message = commitMessage(reports);
  await Bun.write(commitPath, message);
  console.log(message);
}
if (failed === selected.length) {
  process.exit(1);
}
