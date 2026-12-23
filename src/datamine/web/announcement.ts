import { targets } from "@/datamine/web/config";
import { webSections } from "@/datamine/web/sections";
import { isHeadline, listTopic, sectionTopic } from "@/notify/announcement";

import type { Report } from "@/datamine/web/types";
import type { Announcement } from "@/notify/announcement";

const externalSuffix = /-external$/u;

const shortVersion = (version: string) => version.replace(externalSuffix, "");

const label = (version: string | undefined, build: string | undefined) =>
  version ? `**${shortVersion(version)}** (\`${build}\`)` : `\`${build}\``;

export const webAnnouncement = (report: Report): Announcement => {
  const { build, host, version } = report;
  const topics = [
    ...webSections.flatMap(({ name, tier, title }) =>
      sectionTopic(title, tier, report.sections[name])
    ),
    ...listTopic(
      "Moved strings",
      "extra",
      report.movedStrings.map(([from, to]) => `${from} -> ${to}`)
    ),
  ];
  const quiet = version.from === version.to && !topics.some(isHeadline);
  const newVersion = version.to && shortVersion(version.to);
  return {
    author: { name: host, url: `https://${host}` },
    color: targets.find((target) => target.id === report.target)?.color ?? 0,
    heading: host,
    note: quiet ? "No UI changes" : undefined,
    quiet,
    threadName: `${newVersion || build} · ${host}`,
    title: quiet
      ? `Rebuild ${build}`
      : `New build${newVersion ? ` ${newVersion}` : ""}`,
    topics,
    versions: `${label(version.from, report.previousBuild)} → ${label(version.to, build)}`,
  };
};
