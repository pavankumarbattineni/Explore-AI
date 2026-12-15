import { seeded } from "./random";

/** Tokens gained per round: the accepted guesses, and one from the large model. */
export const tokensPerRound = (accept: number, guesses: number) =>
  accept === 1 ? guesses + 1 : (1 - accept ** (guesses + 1)) / (1 - accept);

/** Against writing with the large model alone; a guess costs `cost` of a large step. */
export const speedUp = (accept: number, guesses: number, cost: number) => tokensPerRound(accept, guesses) / (1 + guesses * cost);

/** A few example rounds: how many of the guesses were accepted in each. */
export function rounds(accept: number, guesses: number, count: number, seed: number): number[] {
  const random = seeded(seed);
  return Array.from({ length: count }, () => {
    let taken = 0;
    while (taken < guesses && random() < accept) taken++;
    return taken;
  });
}
