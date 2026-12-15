export const PAIRS = 4;

/** How far each pair of numbers turns per position. */
export const speeds = (base: number) => Array.from({ length: PAIRS }, (_, i) => base ** (-i / PAIRS));

/** RoPE: the match of two equal vectors that stand `distance` apart. */
export const ropeScore = (distance: number, base: number) => speeds(base).reduce((sum, speed) => sum + Math.cos(distance * speed), 0) / PAIRS;

/** ALiBi: what is taken off the score, for one head. */
export const alibiPenalty = (distance: number, slope: number) => -slope * Math.abs(distance);
