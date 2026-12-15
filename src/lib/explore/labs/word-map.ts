import type { Matrix } from "./lora";

/** Hand-made meanings: royal, male, female, person, animal, size, town, country, France, Italy, Japan, food, drink, machine. */
const V = (...parts: [number, number][]) => Array.from({ length: 14 }, (_, i) => parts.find(([at]) => at === i)?.[1] ?? 0);
export const WORDS: Record<string, number[]> = {
  king: V([0, 1], [1, 1], [3, 1]),
  queen: V([0, 1], [2, 1], [3, 1]),
  prince: V([0, 0.8], [1, 1], [3, 1], [5, -0.5]),
  man: V([1, 1], [3, 1]),
  woman: V([2, 1], [3, 1]),
  girl: V([2, 1], [3, 1], [5, -0.6]),
  dog: V([4, 1], [5, -0.2], [1, 0.1]),
  cat: V([4, 1], [5, -0.5], [2, 0.1]),
  horse: V([4, 1], [5, 0.6]),
  Paris: V([6, 1], [8, 1]),
  Rome: V([6, 1], [9, 1]),
  Tokyo: V([6, 1], [10, 1], [5, 0.3]),
  France: V([7, 1], [8, 1], [5, 0.2]),
  Italy: V([7, 1], [9, 1], [5, 0.1]),
  Japan: V([7, 1], [10, 1]),
  bread: V([11, 1], [8, 0.2]),
  pasta: V([11, 1], [9, 0.4]),
  sushi: V([11, 1], [10, 0.4]),
  tea: V([12, 1], [11, 0.4], [10, 0.2]),
  coffee: V([12, 1], [11, 0.4], [9, 0.2]),
  car: V([13, 1], [5, 0.4]),
  train: V([13, 1], [5, 0.9]),
};

const inner = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);
export const likeness = (a: number[], b: number[]) => inner(a, b) / Math.sqrt(inner(a, a) * inner(b, b));

/** Every other word, the most similar first. */
export function nearest(vector: number[], without: string[]): { word: string; like: number }[] {
  return Object.entries(WORDS)
    .filter(([word]) => !without.includes(word))
    .map(([word, row]) => ({ word, like: likeness(vector, row) }))
    .sort((a, b) => b.like - a.like);
}

/** a − b + c */
export const analogy = (a: string, b: string, c: string) => WORDS[a].map((x, i) => x - WORDS[b][i] + WORDS[c][i]);

/** The flattest view of all the words: their two directions of greatest spread (PCA). */
export function flatten(): { place: (vector: number[]) => [number, number]; kept: number } {
  const rows = Object.values(WORDS);
  const mean = rows[0].map((_, i) => rows.reduce((sum, row) => sum + row[i], 0) / rows.length);
  let rest: Matrix = rows.map((row) => row.map((x, i) => x - mean[i]));
  const total = rest.flat().reduce((sum, x) => sum + x * x, 0);
  const axes = [0, 1].map(() => {
    let axis = mean.map((_, i) => 1 + (i % 3));
    for (let turn = 0; turn < 200; turn++) {
      const along = rest.map((row) => inner(row, axis));
      axis = axis.map((_, i) => rest.reduce((sum, row, r) => sum + row[i] * along[r], 0));
      const size = Math.sqrt(inner(axis, axis));
      axis = axis.map((x) => x / size);
    }
    rest = rest.map((row) => { const along = inner(row, axis); return row.map((x, i) => x - along * axis[i]); });
    return axis;
  });
  const left = rest.flat().reduce((sum, x) => sum + x * x, 0);
  return {
    place: (vector) => axes.map((axis) => inner(vector.map((x, i) => x - mean[i]), axis)) as [number, number],
    kept: 1 - left / total,
  };
}

/** Map places in percent: the flat view stretched to the frame, then words nudged apart until none cover each other. */
export function layout(place: (vector: number[]) => [number, number]): { word: string; left: number; top: number }[] {
  const flat = Object.entries(WORDS).map(([word, row]) => ({ word, at: place(row) }));
  const stretch = (axis: 0 | 1) => {
    const all = flat.map(({ at }) => at[axis]);
    const [low, high] = [Math.min(...all), Math.max(...all)];
    return (value: number) => 12 + ((value - low) / (high - low)) * 76;
  };
  const [across, up] = [stretch(0), stretch(1)];
  const spots = flat.map(({ word, at }) => ({ word, left: across(at[0]), top: 100 - up(at[1]) }));
  const [wide, high] = LABEL;
  for (let turn = 0; turn < 600; turn++)
    for (let i = 0; i < spots.length; i++)
      for (let j = i + 1; j < spots.length; j++) {
        const [a, b] = [spots[i], spots[j]];
        const [dx, dy] = [b.left - a.left, b.top - a.top];
        const [overX, overY] = [wide - Math.abs(dx), high - Math.abs(dy)];
        if (overX <= 0 || overY <= 0) continue;
        if (overX / wide < overY / high) {
          const push = ((dx < 0 ? -1 : 1) * overX) / 2;
          [a.left, b.left] = [a.left - push, b.left + push];
        } else {
          const push = ((dy < 0 ? -1 : 1) * overY) / 2;
          [a.top, b.top] = [a.top - push, b.top + push];
        }
        for (const spot of [a, b]) {
          spot.left = Math.min(Math.max(spot.left, 10), 90);
          spot.top = Math.min(Math.max(spot.top, 6), 94);
        }
      }
  return spots;
}

/** The room one word needs on a phone, in percent of the map. */
export const LABEL = [18, 10.5] as const;
