import { normals, seeded } from "./random";

/** 512 made-up weights with the usual bell shape; one of them can be an outlier. */
export function weights(outlier: number): number[] {
  const normal = normals(seeded(11));
  const list = Array.from({ length: 512 }, () => normal() * 0.35);
  list[100] = Math.max(outlier, list[100]);
  return list;
}

/** Rounds one group to a grid of 2^bits steps between its smallest and largest value. */
export function roundGroup(values: number[], bits: number): number[] {
  const low = Math.min(...values);
  const scale = (Math.max(...values) - low) / (2 ** bits - 1) || 1;
  const zero = Math.round(-low / scale);
  return values.map((value) => scale * (Math.min(Math.max(Math.round(value / scale) + zero, 0), 2 ** bits - 1) - zero));
}

export function quantize(values: number[], bits: number, group: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < values.length; i += group) out.push(...roundGroup(values.slice(i, i + group), bits));
  return out;
}

/** The size of the rounding errors beside the size of the weights. */
export function relativeError(values: number[], rounded: number[]): number {
  const size = (list: number[]) => Math.sqrt(list.reduce((sum, value) => sum + value ** 2, 0));
  return size(values.map((value, i) => value - rounded[i])) / size(values);
}

/** Bits per weight, with one 16-bit scale per group. */
export const bitsPerWeight = (bits: number, group: number) => bits + 16 / group;
