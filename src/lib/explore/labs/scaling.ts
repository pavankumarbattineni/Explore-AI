/** The fit published with Chinchilla (arXiv 2203.15556), in nats per token. */
export const scalingLoss = (parameters: number, tokens: number) => 1.69 + 406.4 / parameters ** 0.34 + 410.7 / tokens ** 0.28;

/** C = 6ND, so the budget and the size decide the number of tokens. */
export const tokensFor = (compute: number, parameters: number) => compute / (6 * parameters);

/** The 20-tokens-per-parameter rule for a given budget. */
export function chinchilla(compute: number) {
  const parameters = Math.sqrt(compute / 120);
  return { parameters, tokens: 20 * parameters };
}

export const REAL_MODELS = [
  { name: "GPT-3", parameters: 175e9, tokens: 300e9 },
  { name: "Chinchilla", parameters: 70e9, tokens: 1.4e12 },
  { name: "Llama 3 70B", parameters: 70e9, tokens: 15e12 },
];
