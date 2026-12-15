export const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

/**
 * DPO for one pair. `chosen` and `rejected` say how much more likely each answer
 * is than under the reference model, as log(pi / pi_ref).
 */
export function dpo(chosen: number, rejected: number, beta: number) {
  const margin = beta * (chosen - rejected);
  const preferred = sigmoid(margin);
  return {
    /** -log(sigma(margin)), written so a large negative margin doesn't overflow. */
    loss: Math.log1p(Math.exp(-Math.abs(margin))) + Math.max(-margin, 0),
    preferred,
    /** How hard this pair pushes: |dL / d(chosen)|. */
    push: beta * (1 - preferred),
  };
}

/** One step of gradient descent on the two log-ratios. */
export function step(chosen: number, rejected: number, beta: number, rate = 1): [number, number] {
  const { push } = dpo(chosen, rejected, beta);
  return [chosen + rate * push, rejected - rate * push];
}
