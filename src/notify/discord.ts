import { batchEmbeds, linkButton } from "@/discord/components";
import { codeBlock } from "@/lib/markdown";
import { byTier, isHeadline } from "@/notify/announcement";
import { chunkLines } from "@/notify/diff";

import type { Embed, MessagePayload } from "@/discord/types";
import type { Announcement } from "@/notify/announcement";

export interface Post {
  summary: MessagePayload;
  thread?: { messages: Embed[][]; name: string };
}

const identity = {
  icon: "https://music.apple.com/assets/favicon/favicon-180.png",
  username: "Apple Music",
};
const blockSize = 3900;
const maxSectionBlocks = 10;
const maxLineLength = 300;

const diffEmbeds = (
  title: string,
  lines: string[],
  color: number,
  link: string
): Embed[][] => {
  const blocks = chunkLines(lines, blockSize);
  const shown =
    blocks.length > maxSectionBlocks
      ? blocks.slice(0, maxSectionBlocks - 1)
      : blocks;
  const embeds = shown.map((block, index): Embed => ({
    color,
    description: `## ${title}${index > 0 ? " (continued)" : ""}
${codeBlock("diff", block)}`,
  }));
  const hidden = blocks.length - shown.length;
  if (hidden > 0) {
    embeds.push({
      color,
      description: `${hidden} more ${hidden === 1 ? "block" : "blocks"} not shown. [See the full diff](${link})`,
    });
  }
  return batchEmbeds(embeds);
};

const summaryEmbed = (announcement: Announcement, link: string): Embed => ({
  author: { icon_url: identity.icon, ...announcement.author },
  color: announcement.color,
  description: [announcement.versions, announcement.note]
    .filter(Boolean)
    .join("\n"),
  fields: announcement.topics
    .filter((topic) => topic.tier !== "extra")
    .map((topic) => ({
      inline: true,
      name: topic.title,
      value: `\`${topic.count}\``,
    })),
  footer: { text: identity.username },
  timestamp: new Date().toISOString(),
  title: announcement.title,
  url: link,
});

export const discordPost = (
  announcement: Announcement,
  link: string
): Post => ({
  summary: {
    components: [linkButton("View on GitHub", link)],
    embeds: [summaryEmbed(announcement, link)],
  },
  thread: announcement.quiet
    ? undefined
    : {
        messages: byTier(announcement.topics)
          .filter(isHeadline)
          .flatMap((topic) =>
            diffEmbeds(
              topic.title,
              topic.lines(maxLineLength),
              announcement.color,
              link
            )
          ),
        name: announcement.threadName,
      },
});
