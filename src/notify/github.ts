import { warn } from "@/lib/annotations";
import { codeBlock } from "@/lib/markdown";
import { byTier, isHeadline } from "@/notify/announcement";

import type { Announcement } from "@/notify/announcement";

const commentLimit = 60_000;
const minimumBlock = 500;
const blockReserve = 300;
const maxLineLength = 1000;

const diffBlock = (lines: string[], budget: number) => {
  const shown: string[] = [];
  let size = 0;
  for (const line of lines) {
    if (size + line.length + 1 > budget) {
      break;
    }
    shown.push(line);
    size += line.length + 1;
  }
  const hidden = lines.length - shown.length;
  const body = codeBlock("diff", shown);
  return hidden > 0 ? `${body}\n\n_${hidden} more lines not shown._` : body;
};

const folded = (summary: string, body: string) =>
  `<details>\n<summary><b>${summary}</b></summary>\n\n${body}\n\n</details>`;

export const commentBody = (announcement: Announcement) => {
  const parts = [`## ${announcement.heading}`, announcement.versions];
  let budget = commentLimit - parts.join("\n\n").length;
  for (const topic of byTier(announcement.topics)) {
    if (budget < minimumBlock) {
      break;
    }
    const heading = `${topic.title} (${topic.count})`;
    const body = diffBlock(topic.lines(maxLineLength), budget - blockReserve);
    const part = isHeadline(topic)
      ? `### ${heading}\n\n${body}`
      : folded(heading, body);
    parts.push(part);
    budget -= part.length + 2;
  }
  return parts.join("\n\n");
};

export const postComment = async (body: string) => {
  const {
    COMMIT_SHA: sha,
    GITHUB_REPOSITORY: repository,
    GITHUB_TOKEN: token,
  } = Bun.env;
  if (!sha || !repository || !token) {
    console.log(body);
    return;
  }
  const response = await fetch(
    `https://api.github.com/repos/${repository}/commits/${sha}/comments`,
    {
      body: JSON.stringify({ body }),
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      method: "POST",
    }
  );
  if (!response.ok) {
    warn("GitHub comment", `${response.status}: ${await response.text()}`);
    return;
  }
  return ((await response.json()) as { html_url: string }).html_url;
};
