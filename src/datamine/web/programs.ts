import { parseSync } from "oxc-parser";

import type { Node, Program } from "oxc-parser";

export type Programs = Map<string, Program>;

export const parsePrograms = (sources: Map<string, string>): Programs =>
  new Map(
    [...sources]
      .filter(([file]) => file.endsWith(".js"))
      .map(([file, source]) => [file, parseSync(file, source).program])
  );

export const literalString = (node: Node | null | undefined) =>
  node?.type === "Literal" && typeof node.value === "string"
    ? node.value
    : undefined;
