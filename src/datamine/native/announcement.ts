import { color, device } from "@/datamine/native/config";
import { describeItem, nativeSections } from "@/datamine/native/sections";
import { listTopic, sectionTopic } from "@/notify/announcement";

import type { Build, NativeReport } from "@/datamine/native/types";
import type { Announcement } from "@/notify/announcement";

const label = (build: Build) => `**${build.version}** (\`${build.build}\`)`;

export const nativeAnnouncement = (report: NativeReport): Announcement => {
  const { from, to, unexplained } = report;
  const missed = unexplained
    .map(describeItem)
    .toSorted()
    .map((line) => `! ${line}`);
  const topics = [
    ...nativeSections(report).flatMap(({ section, title }) =>
      sectionTopic(title, "notable", section)
    ),
    ...listTopic("Possibly missed", "urgent", missed),
  ];
  return {
    author: { name: `iOS · ${device}` },
    color,
    heading: `iOS ${to.version}`,
    note:
      missed.length > 0
        ? `${missed.length} items are still in the build but were not found. The extractor may need a fix.`
        : undefined,
    quiet: topics.length === 0,
    threadName: `iOS ${to.version} (${to.build})`,
    title: `New iOS build ${to.version}`,
    topics,
    versions: `${label(from)} → ${label(to)}`,
  };
};
