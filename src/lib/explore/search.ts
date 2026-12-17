export type EntryKind = "Topic" | "Path" | "Roadmap" | "Lab" | "Assistant" | "Model" | "Tool" | "News" | "Term" | "Paper";

export interface SearchEntry {
  kind: EntryKind;
  title: string;
  text: string;
  href: string;
  /** Left out for things that have no mark, such as topics. */
  logo?: string | null;
  /** Other names people type, in lower case. */
  aliases?: string;
}

export const KIND_ORDER: EntryKind[] = ["Topic", "Path", "Roadmap", "Lab", "Assistant", "Model", "Tool", "News", "Term", "Paper"];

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
  /** How many match, shown or not. */
  total: number;
}

const FEW = 6;
/** Enough to read through; past it, a longer query helps more. */
export const MANY = 200;

/** The best results of each kind, or nearly all for the kind in `open`; the kind with the best match first. */
export function searchEntries(entries: SearchEntry[], text: string, open: EntryKind | null = null): SearchGroup[] {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  const words = query.split(/\s+/);
  const scored = entries.map((entry) => ({ entry, points: score(entry, query, words) })).filter(({ points }) => points > 0);
  return KIND_ORDER.map((kind) => scored.filter(({ entry }) => entry.kind === kind).sort((a, b) => b.points - a.points))
    .filter((group) => group.length > 0)
    .sort((a, b) => b[0].points - a[0].points)
    .map((group) => {
      const { kind } = group[0].entry;
      return { kind, total: group.length, entries: group.slice(0, kind === open ? MANY : FEW).map(({ entry }) => entry) };
    });
}
