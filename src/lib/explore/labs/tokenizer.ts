/** Byte-pair encoding on characters, trained on a few sentences in the browser. */

/** Marks the start of a word, so that a space is never lost. */
export const WORD_START = "\u2581";

export const TRAINING_TEXT = `the lower the light the lower the tide and the newest widest river is the slowest
lower and lowest newer and newest wider and widest older and oldest
the model reads the text and the model learns the pieces in the text
the cup fell because it slipped and the cup broke and the tea ran over the table
reading and writing and learning and playing and thinking
unhappy unkind unable believable readable breakable drinkable
the straw in the berry and the berry in the straw`;

export type Merge = readonly [string, string];

const split = (word: string) => [...(WORD_START + word)];
const pairKey = (a: string, b: string) => `${a} ${b}`;

function join(pieces: string[], [a, b]: Merge): string[] {
  const joined: string[] = [];
  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i] === a && pieces[i + 1] === b) {
      joined.push(a + b);
      i++;
    } else joined.push(pieces[i]);
  }
  return joined;
}

/** Learns up to `count` merges, always joining the most frequent pair (the first seen wins a tie). */
export function learnMerges(text: string, count: number): Merge[] {
  const frequency = new Map<string, number>();
  for (const word of text.split(/\s+/).filter(Boolean)) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  let words = [...frequency].map(([word, times]) => ({ pieces: split(word), times }));
  const merges: Merge[] = [];
  while (merges.length < count) {
    const pairs = new Map<string, number>();
    for (const { pieces, times } of words)
      for (let i = 0; i < pieces.length - 1; i++) {
        const key = pairKey(pieces[i], pieces[i + 1]);
        pairs.set(key, (pairs.get(key) ?? 0) + times);
      }
    let best = "";
    let most = 1; // A pair seen once is not worth a place in the vocabulary.
    for (const [key, times] of pairs) if (times > most) [best, most] = [key, times];
    if (!best) break;
    const merge = best.split(" ") as unknown as Merge;
    merges.push(merge);
    words = words.map((word) => ({ ...word, pieces: join(word.pieces, merge) }));
  }
  return merges;
}

/** Splits text with the first `merges`, in the order they were learned. */
export const encode = (text: string, merges: readonly Merge[]): string[] =>
  text
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => merges.reduce((pieces, merge) => join(pieces, merge), split(word)));

export const decode = (pieces: string[]): string => pieces.join("").replaceAll(WORD_START, " ").trim();
