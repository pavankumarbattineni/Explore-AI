export type EntryKind = "Topic" | "Tool" | "Model" | "Term";

export interface SearchEntry {
  kind: EntryKind;
  title: string;
  text: string;
  href: string;
  logo?: string | null;
  /** Other names people type, in lower case. */
  aliases?: string;
}

export const KIND_ORDER: EntryKind[] = ["Topic", "Model", "Tool", "Term"];

/** Exact name, then names that start with it, then a word that does, then the description. */
function score(entry: SearchEntry, query: string, words: string[]): number {
  const title = entry.title.toLowerCase();
  const aliases = entry.aliases?.split(",") ?? [];
  if (title === query || aliases.includes(query)) return 5;
  if (title.startsWith(query)) return 4;
  const names = `${title} ${aliases.join(" ")}`;
  if (words.every((word) => names.split(/[^\p{L}\p{N}]+/u).some((part) => part.startsWith(word)))) return 3;
  if (words.every((word) => names.includes(word))) return 2;
  if (words.every((word) => `${names} ${entry.text.toLowerCase()}`.includes(word))) return 1;
  return 0;
}

export interface SearchGroup {
  kind: EntryKind;
  entries: SearchEntry[];
}

/** At most `limit` results of each kind, the kind with the best match first. */
export function searchEntries(entries: SearchEntry[], text: string, limit = 5): SearchGroup[] {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  const words = query.split(/\s+/);
  const scored = entries.map((entry) => ({ entry, points: score(entry, query, words) })).filter(({ points }) => points > 0);
  return KIND_ORDER.map((kind) => scored.filter(({ entry }) => entry.kind === kind).sort((a, b) => b.points - a.points))
    .filter((group) => group.length > 0)
    .sort((a, b) => b[0].points - a[0].points)
    .map((group) => ({ kind: group[0].entry.kind, entries: group.slice(0, limit).map(({ entry }) => entry) }));
}
