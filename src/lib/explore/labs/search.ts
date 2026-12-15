export interface Passage {
  id: string;
  text: string;
}

export const PASSAGES: Passage[] = [
  { id: "returns", text: "You may return goods within 30 days. We then refund the purchase price." },
  { id: "e4012", text: "Error E-4012 means that the pump is blocked. Clean the filter." },
  { id: "e4021", text: "Error E-4021 means that the door is open. Close it firmly." },
  { id: "cancel", text: "You can cancel your subscription in the settings at any time." },
  { id: "delivery", text: "Delivery takes two to four days. You receive a tracking number by email." },
  { id: "password", text: "To reset your password, choose Forgotten on the sign-in page." },
  { id: "warranty", text: "The warranty covers faults in the machine for two years." },
  { id: "noise", text: "A loud noise while spinning often comes from feet that are not level." },
  { id: "detergent", text: "Use no more than 60 ml of detergent per wash." },
  { id: "invoice", text: "Invoices are sent by email and are kept in your account." },
];

export const QUESTIONS = [
  { value: "money", label: "How do I get my money back?", right: "returns", says: "Not one word of the question stands in the right passage, so keywords find nothing. The search by meaning knows that “money back” and “refund” belong together." },
  { value: "code", label: "E-4012", right: "e4012", says: "To the search by meaning all error codes look alike, and it puts the wrong one first. Keywords tell them apart exactly. Merged, the right one wins." },
  { value: "quit", label: "I want to end my membership", right: "cancel", says: "Keywords trip over small words such as “to” and land on the password page. Meaning finds the subscription, and merging keeps it on top." },
  { value: "login", label: "password forgotten", right: "password", says: "Both put the right passage first, so merging only confirms it." },
] as const;

const words = (text: string): string[] => text.toLowerCase().match(/[a-z0-9-]+/g) ?? [];

/** BM25 with the usual k1 = 1.5 and b = 0.75. */
export function keywordScores(query: string, passages: Passage[]): number[] {
  const texts = passages.map(({ text }) => words(text));
  const average = texts.reduce((sum, text) => sum + text.length, 0) / texts.length;
  return texts.map((text) =>
    words(query).reduce((sum, word) => {
      const holding = texts.filter((other) => other.includes(word)).length;
      const count = text.filter((other) => other === word).length;
      const rarity = Math.log(1 + (texts.length - holding + 0.5) / (holding + 0.5));
      return sum + (rarity * count * 2.5) / (count + 1.5 * (0.25 + (0.75 * text.length) / average));
    }, 0),
  );
}

/** A tiny stand-in for an embedding model: words that share a meaning share a direction. */
const MEANINGS: string[][] = [
  "money refund price purchase invoices pay",
  "back return goods refund",
  "end cancel stop quit subscription membership",
  "error fault faults means blocked broken e-4012 e-4021",
  "password sign-in forgotten reset account login",
  "delivery tracking days receive",
  "noise loud spinning level",
  "detergent wash ml clean filter",
  "warranty years covers machine",
  "email number account settings",
].map((list) => list.split(" "));
const meaning = (text: string) => MEANINGS.map((group) => words(text).filter((word) => group.includes(word)).length);

/** The cosine between question and passage. */
export function meaningScores(query: string, passages: Passage[]): number[] {
  const inner = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);
  const q = meaning(query);
  return passages.map(({ text }) => {
    const p = meaning(text);
    return inner(q, p) / (Math.sqrt(inner(q, q) * inner(p, p)) || 1);
  });
}

/** Passage numbers, best first; those without any score are left out. */
export const ranking = (scores: number[]) => scores.map((_, i) => i).filter((i) => scores[i] > 1e-9).sort((a, b) => scores[b] - scores[a]);

/** Reciprocal rank fusion: only the places count, not the scores. */
export function merge(lists: number[][], size: number): number[] {
  const scores = Array<number>(size).fill(0);
  for (const list of lists) list.forEach((passage, place) => (scores[passage] += 1 / (60 + place + 1)));
  return scores;
}
