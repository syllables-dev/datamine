export interface Section {
  added: string[];
  removed: string[];
  updated: [string, string][];
}

export const counts = (section: Section) =>
  `+${section.added.length} -${section.removed.length} ~${section.updated.length}`;

export const isEmpty = (section: Section) =>
  section.added.length + section.removed.length + section.updated.length === 0;
