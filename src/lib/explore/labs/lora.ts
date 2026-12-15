import { normals, seeded } from "./random";

export type Matrix = number[][];
export const SIZE = 16;

/** A made-up "ideal change": three strong patterns, and a little noise. */
export function idealChange(): Matrix {
  const normal = normals(seeded(5));
  const wave = (cycles: number, shift: number) => Array.from({ length: SIZE }, (_, i) => Math.sin(((i + shift) / SIZE) * cycles * 2 * Math.PI));
  const patterns = [
    { size: 1, u: wave(1, 0), v: wave(1, 3) },
    { size: 0.6, u: wave(2, 1), v: wave(3, 0) },
    { size: 0.35, u: wave(4, 2), v: wave(2, 5) },
  ];
  return Array.from({ length: SIZE }, (_, r) =>
    Array.from({ length: SIZE }, (_, c) => patterns.reduce((sum, { size, u, v }) => sum + size * u[r] * v[c], 0) + normal() * 0.06),
  );
}

const length = (v: number[]) => Math.sqrt(v.reduce((sum, x) => sum + x * x, 0));

/** The best matrix of a given rank: take out the strongest pattern, again and again. */
export function lowRank(target: Matrix, rank: number): Matrix {
  let rest = target.map((row) => [...row]);
  const sum = target.map((row) => row.map(() => 0));
  for (let k = 0; k < rank; k++) {
    let v = rest[0].map((_, i) => 1 + ((i * 7 + k) % 5));
    let u: number[] = [];
    for (let turn = 0; turn < 60; turn++) {
      u = rest.map((row) => row.reduce((s, x, i) => s + x * v[i], 0));
      const size = length(u) || 1;
      u = u.map((x) => x / size);
      v = rest[0].map((_, c) => rest.reduce((s, row, r) => s + row[c] * u[r], 0));
    }
    rest = rest.map((row, r) => row.map((x, c) => x - u[r] * v[c]));
    sum.forEach((row, r) => row.forEach((_, c) => (row[c] += u[r] * v[c])));
  }
  return sum;
}

/** What is still missing, as a share of the whole change. */
export const missing = (target: Matrix, fit: Matrix) =>
  length(target.flatMap((row, r) => row.map((x, c) => x - fit[r][c]))) / length(target.flat());

export const loraWeights = (width: number, rank: number) => 2 * width * rank;
