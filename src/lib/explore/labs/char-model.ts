import { normals, seeded } from "./random";

const TEXT =
  "apple table window garden flower water river mountain summer winter morning evening kitchen bottle paper letter number picture music dinner butter cheese orange lemon tomato potato carrot chicken rabbit horse monkey tiger eagle forest island village market street bridge castle tower church school teacher doctor farmer baker painter singer writer reader brother sister mother father daughter uncle cousin friend neighbour people person summer colour yellow purple silver golden little simple gentle clever strong heavy narrow modern ancient travel follow answer wonder remember discover gather listen finish begin enter open close carry borrow understand planet rocket engine machine computer keyboard printer camera pocket jacket button needle ribbon blanket pillow mirror candle lantern basket ladder hammer anchor harbour sailor captain soldier general minister president hotel station airport ticket passenger luggage holiday weather thunder lightning shadow sunlight rainbow puddle meadow valley desert ocean coral dolphin turtle spider beetle butterfly sparrow pigeon parrot feather branch blossom cherry peach walnut almond honey sugar pepper ginger garlic onion cabbage spinach".split(" ");

const LETTERS = ".abcdefghijklmnopqrstuvwxyz";
const LOOK_BACK = 3;
const EMBED = 4;
const HIDDEN = 12;
const C = LETTERS.length;

interface Example {
  context: number[];
  next: number;
}

/** Every "three letters, then this one" in a list of words. "." marks start and end. */
function examples(words: string[]): Example[] {
  return words.flatMap((word) => {
    const ids = [...".".repeat(LOOK_BACK), ...word, "."].map((c) => LETTERS.indexOf(c));
    return ids.slice(LOOK_BACK).map((next, i) => ({ context: ids.slice(i, i + LOOK_BACK), next }));
  });
}

/** `words` to practise on, and 30 others that the model never sees. */
export function lessons(words: number) {
  const random = seeded(2);
  const all = [...new Set(TEXT)].map((word) => ({ word, key: random() })).sort((a, b) => a.key - b.key).map(({ word }) => word);
  return { train: examples(all.slice(30, 30 + words)), held: examples(all.slice(0, 30)) };
}

export interface CharModel {
  embed: Float64Array;
  into: Float64Array;
  out: Float64Array;
  step: number;
}

export function createModel(seed = 3): CharModel {
  const normal = normals(seeded(seed));
  const fill = (size: number, spread: number) => Float64Array.from({ length: size }, () => normal() * spread);
  return {
    embed: fill(C * EMBED, 0.5),
    into: fill((LOOK_BACK * EMBED + 1) * HIDDEN, 0.2),
    out: fill((HIDDEN + 1) * C, 0.02),
    step: 0,
  };
}

/** The chance of each letter after three others, and what was computed on the way. */
function forward(model: CharModel, context: number[]) {
  const input = new Float64Array(LOOK_BACK * EMBED + 1).fill(1);
  context.forEach((id, k) => { for (let i = 0; i < EMBED; i++) input[k * EMBED + i] = model.embed[id * EMBED + i]; });
  const hidden = new Float64Array(HIDDEN + 1).fill(1);
  for (let h = 0; h < HIDDEN; h++) {
    let z = 0;
    for (let i = 0; i < input.length; i++) z += model.into[h * input.length + i] * input[i];
    hidden[h] = Math.tanh(z);
  }
  const scores = new Float64Array(C);
  for (let c = 0; c < C; c++) for (let h = 0; h <= HIDDEN; h++) scores[c] += model.out[c * (HIDDEN + 1) + h] * hidden[h];
  const most = Math.max(...scores);
  let total = 0;
  for (let c = 0; c < C; c++) total += scores[c] = Math.exp(scores[c] - most);
  for (let c = 0; c < C; c++) scores[c] /= total;
  return { input, hidden, chance: scores };
}

/** One step on a random batch, in place. Returns the batch's loss. */
export function learn(model: CharModel, data: Example[], rate: number, batch: number, random: () => number): number {
  const change = { embed: new Float64Array(model.embed.length), into: new Float64Array(model.into.length), out: new Float64Array(model.out.length) };
  let loss = 0;
  for (let b = 0; b < batch; b++) {
    const { context, next } = data[Math.floor(random() * data.length)];
    const { input, hidden, chance } = forward(model, context);
    loss -= Math.log(chance[next] + 1e-12);
    const back = new Float64Array(HIDDEN);
    for (let c = 0; c < C; c++) {
      const miss = chance[c] - (c === next ? 1 : 0);
      for (let h = 0; h <= HIDDEN; h++) {
        change.out[c * (HIDDEN + 1) + h] += miss * hidden[h];
        if (h < HIDDEN) back[h] += miss * model.out[c * (HIDDEN + 1) + h];
      }
    }
    for (let h = 0; h < HIDDEN; h++) {
      const delta = back[h] * (1 - hidden[h] ** 2);
      for (let i = 0; i < input.length; i++) {
        change.into[h * input.length + i] += delta * input[i];
        if (i < LOOK_BACK * EMBED) change.embed[context[Math.floor(i / EMBED)] * EMBED + (i % EMBED)] += delta * model.into[h * input.length + i];
      }
    }
  }
  for (const part of ["embed", "into", "out"] as const) for (let i = 0; i < model[part].length; i++) model[part][i] -= (rate * change[part][i]) / batch;
  model.step++;
  return loss / batch;
}

export const averageLoss = (model: CharModel, data: Example[]) =>
  data.reduce((sum, { context, next }) => sum - Math.log(forward(model, context).chance[next] + 1e-12), 0) / data.length;

/** Invents words, letter by letter. */
export function invent(model: CharModel, count: number, seed: number): string[] {
  const random = seeded(seed);
  return Array.from({ length: count }, () => {
    let context = Array<number>(LOOK_BACK).fill(0);
    let word = "";
    while (word.length < 12) {
      const { chance } = forward(model, context);
      let [id, left] = [0, random()];
      while (id < C - 1 && (left -= chance[id]) > 0) id++;
      if (id === 0) break;
      word += LETTERS[id];
      context = [...context.slice(1), id];
    }
    return word || "–";
  });
}

export const charModelSize = () => C * EMBED + (LOOK_BACK * EMBED + 1) * HIDDEN + (HIDDEN + 1) * C;
