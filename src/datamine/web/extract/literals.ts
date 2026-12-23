import { walk } from "oxc-walker";

import type { Program } from "oxc-parser";

import { literalString } from "@/datamine/web/programs";
import { optional } from "@/lib/expect";

import type { Programs } from "@/datamine/web/programs";
import type { Literals, Token } from "@/datamine/web/types";

const jwt = /^eyJ[\w-]+\.eyJ[\w-]+\.[\w-]+$/u;
const svelteClass = /svelte-[a-z0-9]{5,8}/gu;
const appVersion = /^\d+\.\d+\.\d+-external$/u;

const decodeSegment = (segment: string): Record<string, unknown> => {
  try {
    return JSON.parse(
      atob(segment.replaceAll("-", "+").replaceAll("_", "/"))
    ) as Record<string, unknown>;
  } catch {
    return {};
  }
};

const date = (seconds: unknown) =>
  typeof seconds === "number"
    ? new Date(seconds * 1000).toISOString()
    : undefined;

const decodeToken = (token: string): Token => {
  const [header = "", payload = ""] = token.split(".");
  const { kid } = decodeSegment(header);
  const claims = decodeSegment(payload);
  const origins = claims.root_https_origin;
  return {
    exp: date(claims.exp),
    iat: date(claims.iat),
    iss: typeof claims.iss === "string" ? claims.iss : undefined,
    kid: typeof kid === "string" ? kid : undefined,
    origins: Array.isArray(origins) ? origins.map(String) : undefined,
  };
};

const collect = (program: Program, found: Set<string>) => {
  walk(program, {
    enter(node) {
      const text = literalString(node);
      if (text !== undefined) {
        found.add(text);
      } else if (node.type === "TemplateElement" && node.value.cooked) {
        found.add(node.value.cooked);
      }
    },
  });
};

const isCodeString = (text: string) =>
  text.trim().length >= 3 && text.length <= 300 && !jwt.test(text);

export const extractLiterals = (
  programs: Programs,
  origin: string
): Literals => {
  const found = new Set<string>();
  for (const program of programs.values()) {
    collect(program, found);
  }
  const all = [...found];
  return {
    literals: [
      ...new Set(
        all
          .filter(isCodeString)
          .map((text) => text.replaceAll(svelteClass, "svelte-*"))
      ),
    ].toSorted(),
    tokens: all
      .filter((text) => jwt.test(text))
      .map(decodeToken)
      .toSorted((a, b) => `${a.kid}${a.iat}`.localeCompare(`${b.kid}${b.iat}`)),
    version: optional(
      all.find((text) => appVersion.test(text)),
      "app version",
      origin,
      appVersion
    ),
  };
};
