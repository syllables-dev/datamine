export const webSections = [
  { name: "sourcemaps", tier: "notable", title: "Source Maps" },
  { name: "strings", tier: "notable", title: "Strings" },
  { name: "features", tier: "notable", title: "Feature Flags" },
  { name: "overrides", tier: "notable", title: "Override Toggles" },
  { name: "endpoints", tier: "notable", title: "Endpoints" },
  { name: "params", tier: "bundle", title: "Params" },
  { name: "headers", tier: "bundle", title: "Headers" },
  { name: "code", tier: "bulk", title: "Code strings" },
  { name: "tokens", tier: "notable", title: "Tokens" },
  { name: "urls", tier: "bundle", title: "URLs" },
  { name: "chunks", tier: "bundle", title: "Chunks" },
] as const;

export type SectionName = (typeof webSections)[number]["name"];
