import { normals, seeded } from "./random";

export interface Point {
  x: number;
  y: number;
  label: 0 | 1;
}

export const SHAPES = [
  { value: "line", label: "Two halves" },
  { value: "xor", label: "Four corners" },
  { value: "circle", label: "Circle" },
] as const;
export type Shape = (typeof SHAPES)[number]["value"];

/** 80 points between -1 and 1, with a small gap along the border. */
export function points(shape: Shape): Point[] {
  const random = seeded(7);
  const list: Point[] = [];
  while (list.length < 80) {
    const [x, y] = [random() * 2 - 1, random() * 2 - 1];
    const side = { line: x + y * 0.6, xor: x * y * 2, circle: 0.65 - Math.hypot(x, y) }[shape];
    if (Math.abs(side) > 0.08) list.push({ x, y, label: side > 0 ? 1 : 0 });
  }
  return list;
}

/** One row of weights per neuron; the last number in each row is the bias. */
export interface Net {
  layers: number[][][];
  /** Adam's two running averages for every weight, and the step count. */
  mean: number[][][];
  square: number[][][];
  step: number;
}

const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

export function createNet(hidden: number, width: number, seed = 1): Net {
  const normal = normals(seeded(seed));
  const sizes = [2, ...Array<number>(hidden).fill(width), 1];
  const layers = sizes.slice(1).map((out, l) =>
    Array.from({ length: out }, () => Array.from({ length: sizes[l] + 1 }, () => normal() * Math.sqrt(1 / sizes[l]))),
  );
  const zeros = () => layers.map((layer) => layer.map((row) => row.map(() => 0)));
  return { layers, mean: zeros(), square: zeros(), step: 0 };
}

/** What every layer gives out; the last is the probability of label 1. */
function activations(net: Net, x: number, y: number): number[][] {
  const all = [[x, y]];
  net.layers.forEach((layer, l) => {
    const last = l === net.layers.length - 1;
    const input = all[l];
    all.push(
      layer.map((row) => {
        const z = row.reduce((sum, weight, i) => sum + weight * (input[i] ?? 1), 0);
        return last ? sigmoid(z) : Math.tanh(z);
      }),
    );
  });
  return all;
}

export const predict = (net: Net, x: number, y: number) => activations(net, x, y).at(-1)![0];

/** One step over all the points: backpropagation, then Adam. Returns a new net. */
export function trainNet(net: Net, data: Point[], rate = 0.05): Net {
  const gradient = net.layers.map((layer) => layer.map((row) => row.map(() => 0)));
  for (const { x, y, label } of data) {
    const all = activations(net, x, y);
    let delta = [all.at(-1)![0] - label];
    for (let l = net.layers.length - 1; l >= 0; l--) {
      const input = all[l];
      const back = input.map(() => 0);
      net.layers[l].forEach((row, n) =>
        row.forEach((weight, i) => {
          gradient[l][n][i] += (delta[n] * (input[i] ?? 1)) / data.length;
          if (i < input.length) back[i] += delta[n] * weight;
        }),
      );
      delta = back.map((value, i) => value * (1 - input[i] ** 2));
    }
  }
  const step = net.step + 1;
  const map = (f: (l: number, n: number, i: number) => number) => net.layers.map((layer, l) => layer.map((row, n) => row.map((_, i) => f(l, n, i))));
  const mean = map((l, n, i) => 0.9 * net.mean[l][n][i] + 0.1 * gradient[l][n][i]);
  const square = map((l, n, i) => 0.999 * net.square[l][n][i] + 0.001 * gradient[l][n][i] ** 2);
  const layers = map(
    (l, n, i) => net.layers[l][n][i] - (rate * mean[l][n][i]) / (1 - 0.9 ** step) / (Math.sqrt(square[l][n][i] / (1 - 0.999 ** step)) + 1e-8),
  );
  return { layers, mean, square, step };
}

export const accuracy = (net: Net, data: Point[]) => data.filter(({ x, y, label }) => predict(net, x, y) > 0.5 === (label === 1)).length / data.length;
export const weightCount = (net: Net) => net.layers.flat(2).length;
