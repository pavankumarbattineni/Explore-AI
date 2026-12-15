/** Each reward beside the group's mean, in units of its spread. All equal gives all zero. */
export function groupAdvantages(rewards: number[]) {
  const mean = rewards.reduce((sum, r) => sum + r, 0) / rewards.length;
  const spread = Math.sqrt(rewards.reduce((sum, r) => sum + (r - mean) ** 2, 0) / rewards.length);
  return { mean, spread, advantages: rewards.map((r) => (spread === 0 ? 0 : (r - mean) / spread)) };
}

/** The chance that a group holds both right and wrong answers. */
export const mixedChance = (p: number, size: number) => 1 - p ** size - (1 - p) ** size;
