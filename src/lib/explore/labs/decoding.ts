import { softmax } from "./attention";

export interface Candidate {
  token: string;
  logit: number;
}

/** "The cup fell off the ..." -- made-up scores, shaped like a real model's. */
export const CANDIDATES: Candidate[] = [
  { token: "table", logit: 5.2 },
  { token: "shelf", logit: 4.5 },
  { token: "counter", logit: 3.9 },
  { token: "desk", logit: 3.5 },
  { token: "edge", logit: 2.6 },
  { token: "tray", logit: 2.2 },
  { token: "roof", logit: 1.1 },
  { token: "horse", logit: 0.1 },
  { token: "moon", logit: -0.6 },
  { token: "Tuesday", logit: -2.4 },
];

export interface DecodingSettings {
  temperature: number;
  topK: number;
  topP: number;
  minP: number;
}

export interface Choice {
  token: string;
  /** After temperature, before any cut. */
  probability: number;
  /** After the cuts, so the kept ones add up to 1. 0 when cut. */
  share: number;
}

/** Temperature, then top-k, top-p and min-p. `candidates` must be sorted, best first. */
export function choices(candidates: Candidate[], { temperature, topK, topP, minP }: DecodingSettings): Choice[] {
  const probabilities = softmax(candidates.map(({ logit }) => logit / Math.max(temperature, 0.01)));
  let before = 0;
  const kept = probabilities.map((probability, i) => {
    // Top-p keeps tokens until the sum *before* this one has reached p, so it never keeps none.
    const keep = i < topK && (i === 0 || before < topP) && probability >= minP * probabilities[0];
    before += probability;
    return keep;
  });
  const total = probabilities.reduce((sum, p, i) => sum + (kept[i] ? p : 0), 0);
  return candidates.map(({ token }, i) => ({
    token,
    probability: probabilities[i],
    share: kept[i] ? probabilities[i] / total : 0,
  }));
}

/** Picks a token for a random number in [0, 1). */
export function pick(list: Choice[], random: number): string {
  let sum = 0;
  for (const { token, share } of list) {
    sum += share;
    if (random < sum) return token;
  }
  return list.findLast((choice) => choice.share > 0)!.token;
}
