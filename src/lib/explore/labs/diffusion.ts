import { normals, seeded } from "./random";

/** Two "subjects": four small clouds above, four below. */
const CENTRES = [
  [-1.5, 0.9], [-0.5, 1.5], [0.5, 1.5], [1.5, 0.9],
  [-1.5, -0.9], [-0.5, -1.5], [0.5, -1.5], [1.5, -0.9],
] as const;
const SPREAD = 0.12;
export const SUBJECTS = [
  { value: "any", label: "Anything" },
  { value: "top", label: "Upper arc" },
  { value: "bottom", label: "Lower arc" },
] as const;
export type Subject = (typeof SUBJECTS)[number]["value"];
const part = (subject: Subject) => (subject === "any" ? CENTRES : subject === "top" ? CENTRES.slice(0, 4) : CENTRES.slice(4));

/** The share of the picture left at noise level t, from 1 (clean) to nearly 0 (noise). */
export const kept = (t: number) => Math.cos((t * 0.98 * Math.PI) / 2) ** 2;

/** The noise to expect in a point. Exact for these clouds, so no network is needed. */
export function expectedNoise(x: number, y: number, t: number, subject: Subject): [number, number] {
  const a = kept(t);
  const variance = a * SPREAD ** 2 + 1 - a;
  const centres = part(subject).map(([cx, cy]) => [Math.sqrt(a) * cx, Math.sqrt(a) * cy]);
  const logs = centres.map(([cx, cy]) => -((x - cx) ** 2 + (y - cy) ** 2) / (2 * variance));
  const most = Math.max(...logs);
  const weights = logs.map((log) => Math.exp(log - most));
  const total = weights.reduce((sum, w) => sum + w, 0);
  const pull = (axis: 0 | 1, value: number) => centres.reduce((sum, centre, i) => sum + (weights[i] / total) * (value - centre[axis]), 0);
  const scale = Math.sqrt(1 - a) / variance;
  return [pull(0, x) * scale, pull(1, y) * scale];
}

/** From pure noise to points, in `steps` steps (DDIM). Returns every stage on the way. */
export function denoise(steps: number, guidance: number, subject: Subject, seed: number, count = 160): [number, number][][] {
  const normal = normals(seeded(seed));
  let points = Array.from({ length: count }, (): [number, number] => [normal(), normal()]);
  const stages = [points];
  for (let s = 0; s < steps; s++) {
    const [now, next] = [1 - s / steps, 1 - (s + 1) / steps];
    const [a, b] = [kept(now), kept(next)];
    points = points.map(([x, y]) => {
      const free = expectedNoise(x, y, now, "any");
      const led = expectedNoise(x, y, now, subject);
      return [x, y].map((value, i) => {
        const noise = subject === "any" ? free[i] : free[i] + guidance * (led[i] - free[i]);
        const clean = (value - Math.sqrt(1 - a) * noise) / Math.sqrt(a);
        return Math.sqrt(b) * clean + Math.sqrt(1 - b) * noise;
      }) as [number, number];
    });
    stages.push(points);
  }
  return stages;
}

/** The share of points that ended up close to one of the clouds asked for. */
export const landed = (points: [number, number][], subject: Subject) =>
  points.filter(([x, y]) => part(subject).some(([cx, cy]) => Math.hypot(x - cx, y - cy) < 3 * SPREAD)).length / points.length;
