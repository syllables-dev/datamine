import { counts, isEmpty } from "@/lib/section";
import { diffLines } from "@/notify/diff";

import type { Section } from "@/lib/section";

const tiers = ["urgent", "notable", "bundle", "bulk", "extra"] as const;

type Tier = (typeof tiers)[number];

interface Topic {
  count: string;
  lines: (maxLength: number) => string[];
  tier: Tier;
  title: string;
}

export interface Announcement {
  author: { name: string; url?: string };
  color: number;
  heading: string;
  note?: string;
  quiet: boolean;
  threadName: string;
  title: string;
  topics: Topic[];
  versions: string;
}

export const sectionTopic = (
  title: string,
  tier: Tier,
  section: Section
): Topic[] =>
  isEmpty(section)
    ? []
    : [
        {
          count: counts(section),
          lines: (maxLength) => diffLines(section, maxLength),
          tier,
          title,
        },
      ];

export const listTopic = (
  title: string,
  tier: Tier,
  lines: string[]
): Topic[] =>
  lines.length > 0
    ? [{ count: String(lines.length), lines: () => lines, tier, title }]
    : [];

export const byTier = (topics: Topic[]) =>
  topics.toSorted((a, b) => tiers.indexOf(a.tier) - tiers.indexOf(b.tier));

export const isHeadline = (topic: Topic) =>
  topic.tier === "urgent" || topic.tier === "notable";
