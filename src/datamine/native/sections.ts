import type { NativeReport, RegressionItem } from "@/datamine/native/types";
import type { Section } from "@/lib/section";

type Describe = (item: RegressionItem) => string;

const typeName = (scope: string) =>
  scope
    .split(":")
    .at(-1)
    ?.replace(/\.CodingKeys$/u, "") ?? scope;

const scopeOnly: Describe = ([, scope]) => scope;
const scopeAndValue: Describe = ([, scope, value]) => `${scope} ${value}`;
const everything: Describe = (item) => item.filter(Boolean).join(" ");

const kindsBySection: { kinds: Record<string, Describe>; title: string }[] = [
  { kinds: { request: scopeOnly }, title: "Endpoints" },
  { kinds: { "request-param": scopeAndValue }, title: "Params" },
  {
    kinds: { method: ([, scope, value]) => `${value} ${scope}` },
    title: "Methods",
  },
  {
    kinds: { "caller-param": scopeAndValue, "caller-request": scopeOnly },
    title: "Catalog lookups",
  },
  {
    kinds: { key: ([, scope, value]) => `${typeName(scope)}: ${value}` },
    title: "Response fields",
  },
  {
    kinds: { type: ([, scope, value]) => `${scope} = ${value}` },
    title: "Resource types",
  },
  {
    kinds: {
      flag: scopeOnly,
      "flag-state": ([, scope, value]) => `${scope} (${value || "declared"})`,
    },
    title: "Feature flags",
  },
];

const otherTitle = "Other";

const describers = new Map(
  kindsBySection.flatMap(({ kinds, title }) =>
    Object.entries(kinds).map(([kind, describe]) => [kind, { describe, title }])
  )
);

export const describeItem = (item: RegressionItem) =>
  (describers.get(item[0])?.describe ?? everything)(item);

const titleOf = (item: RegressionItem) =>
  describers.get(item[0])?.title ?? otherTitle;

const sameState = (a: RegressionItem, b: RegressionItem) =>
  a[0] === "flag-state" && a[0] === b[0] && a[1] === b[1];

const changedLines = (
  title: string,
  items: RegressionItem[],
  others: RegressionItem[]
) =>
  items
    .filter(
      (item) =>
        titleOf(item) === title &&
        !others.some((other) => sameState(item, other))
    )
    .map(describeItem)
    .toSorted();

export const nativeSections = ({
  gained,
  removed,
}: Pick<NativeReport, "gained" | "removed">) => {
  const updated = removed.flatMap((from) => {
    const to = gained.find((item) => sameState(from, item));
    return to ? [{ from, to }] : [];
  });
  return [...kindsBySection.map(({ title }) => title), otherTitle].map(
    (title): { section: Section; title: string } => ({
      section: {
        added: changedLines(title, gained, removed),
        removed: changedLines(title, removed, gained),
        updated: updated
          .filter(({ from }) => titleOf(from) === title)
          .map(({ from, to }) => [describeItem(from), describeItem(to)]),
      },
      title,
    })
  );
};
