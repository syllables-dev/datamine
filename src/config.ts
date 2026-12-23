export const fromRoot = (path: string) =>
  Bun.fileURLToPath(new URL(`../${path}`, import.meta.url));

export const reportsDir = fromRoot(".datamine");
export const commitPath = `${reportsDir}/commit.txt`;
