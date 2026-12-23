import { nativeAnnouncement } from "@/datamine/native/announcement";
import { regressionPath } from "@/datamine/native/config";
import { readJson } from "@/lib/files";
import { publish } from "@/notify/publish";

import type { NativeReport } from "@/datamine/native/types";

const report = await readJson<NativeReport>(regressionPath);

if (report) {
  await publish(nativeAnnouncement(report));
} else {
  console.log("No regression report, nothing to notify (first snapshot)");
}
