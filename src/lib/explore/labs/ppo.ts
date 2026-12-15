/** What PPO maximises for one action, and whether changing the ratio still changes it. */
export function clipped(ratio: number, advantage: number, epsilon: number) {
  const free = ratio * advantage;
  const held = Math.min(Math.max(ratio, 1 - epsilon), 1 + epsilon) * advantage;
  return { value: Math.min(free, held), free, slope: free <= held ? advantage : 0 };
}
