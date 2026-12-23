import { webAnnouncement } from "@/datamine/web/announcement";
import { reportsPath } from "@/datamine/web/config";
import { publish } from "@/notify/publish";

import type { Report } from "@/datamine/web/types";

const reports = (await Bun.file(reportsPath).json()) as Report[];

for (const report of reports.filter((item) => !item.initial)) {
  await publish(webAnnouncement(report));
}
