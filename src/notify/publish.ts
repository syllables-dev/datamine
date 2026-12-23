import { createClient } from "@/discord/api";
import { warn } from "@/lib/annotations";
import { discordPost } from "@/notify/discord";
import { commentBody, postComment } from "@/notify/github";

import type { DiscordClient } from "@/discord/api";
import type { MessagePayload } from "@/discord/types";
import type { Announcement } from "@/notify/announcement";
import type { Post } from "@/notify/discord";

const {
  COMMIT_SHA: sha,
  DISCORD_BOT_TOKEN: token,
  DISCORD_CHANNEL_ID: channel,
  GITHUB_REPOSITORY: repository,
} = Bun.env;

const repositoryUrl = `https://github.com/${repository ?? "syllables-dev/datamine"}`;

const attempt = async <T>(what: string, task: () => Promise<T>) => {
  try {
    return await task();
  } catch (error) {
    warn(what, error instanceof Error ? error.message : String(error));
  }
};

const send = async (discord: DiscordClient, channelId: string, post: Post) => {
  const summary = await discord.send(channelId, post.summary);
  if (!post.thread) {
    return;
  }
  await attempt("Discord publish", () =>
    discord.crosspost(channelId, summary.id)
  );
  const thread = await discord.startThread(
    channelId,
    summary.id,
    post.thread.name
  );
  for (const embeds of post.thread.messages) {
    await discord.send(thread.id, { embeds });
  }
};

const print = (post: Post) => {
  const threadMessages = post.thread?.messages ?? [];
  const messages: MessagePayload[] = [
    post.summary,
    ...threadMessages.map((embeds) => ({ embeds })),
  ];
  console.log(JSON.stringify(messages, null, 2));
};

export const publish = async (announcement: Announcement) => {
  const commentUrl = await postComment(commentBody(announcement));
  const link =
    commentUrl ?? (sha ? `${repositoryUrl}/commit/${sha}` : repositoryUrl);
  const post = discordPost(announcement, link);
  if (token && channel) {
    await send(createClient(token), channel, post);
  } else {
    print(post);
  }
};
