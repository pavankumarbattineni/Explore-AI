import { softmax } from "./attention";
import { normals, seeded } from "./random";

export const EXPERTS = 8;
export const MOE_TOKENS = ["The", "capital", "of", "Peru", "is", "Lima", ",", "and", "3", "+", "4", "=", "7", ".", "def", "add"];

/** Made-up router scores. Experts 2 and 5 start out popular with everybody. */
const SCORES = (() => {
  const normal = normals(seeded(21));
  return MOE_TOKENS.map(() => Array.from({ length: EXPERTS }, () => normal() * 0.9));
})();
const POPULAR = [0, 0, 2.2, 0, 0, 1.6, 0, -0.6];

/** Which experts each token goes to. `balance` from 0 to 1 takes the popularity away. */
export function route(active: number, balance: number) {
  const tokens = SCORES.map((row) => {
    const shares = softmax(row.map((score, e) => score + POPULAR[e] * (1 - balance)));
    const chosen = shares.map((_, e) => e).sort((a, b) => shares[b] - shares[a]).slice(0, active);
    const total = chosen.reduce((sum, e) => sum + shares[e], 0);
    return shares.map((share, e) => (chosen.includes(e) ? share / total : 0));
  });
  const load = Array.from({ length: EXPERTS }, (_, e) => tokens.filter((row) => row[e] > 0).length);
  const fair = (MOE_TOKENS.length * active) / EXPERTS;
  // The layer is finished when its busiest expert is.
  return { tokens, load, wait: Math.max(...load) / fair };
}
