/** A toy attention layer small enough to read: 4 features, hand-made weights. */

export const FEATURES = ["thing", "refers back", "action", "glue"] as const;
/** Width of the queries and keys (d_k). */
export const KEY_WIDTH = 4;

export interface Sentence {
  id: string;
  tokens: string[];
  /** One row per token, one column per feature. */
  states: number[][];
  /** The token worth looking at first. */
  focus: number;
}

const THING = [1, 0, 0, 0];
const ACTION = [0, 0, 1, 0];
const GLUE = [0, 0, 0, 1];
const PRONOUN = [0.3, 1, 0, 0];

export const SENTENCES: Sentence[] = [
  {
    id: "cup",
    tokens: ["the", "cup", "fell", "because", "it", "slipped"],
    states: [GLUE, THING, ACTION, GLUE, PRONOUN, ACTION],
    focus: 4,
  },
  {
    id: "book",
    tokens: ["Maria", "gave", "Sam", "her", "book"],
    states: [THING, ACTION, THING, PRONOUN, THING],
    focus: 3,
  },
];

export interface Head {
  id: string;
  label: string;
  about: string;
  query: number[][];
  key: number[][];
}

const zeros = () => [0, 0, 0, 0];
/** Rows are the token's features, columns the query or key dimensions. */
export const HEADS: Head[] = [
  {
    id: "reference",
    label: "What does it refer to?",
    about: "Words that refer back look for things.",
    query: [zeros(), [3, 0, 0, 0], zeros(), zeros()],
    key: [[3, 0, 0, 0], zeros(), zeros(), zeros()],
  },
  {
    id: "subject",
    label: "Who did it?",
    about: "Actions look for whatever could have done them.",
    query: [zeros(), zeros(), [0, 3, 0, 0], zeros()],
    key: [[0, 3, 0, 0], [0, 2, 0, 0], zeros(), zeros()],
  },
];

export const multiply = (a: number[][], b: number[][]): number[][] =>
  a.map((row) => b[0].map((_, column) => row.reduce((sum, value, i) => sum + value * b[i][column], 0)));

/** Softmax that gives exactly 0 to -Infinity. */
export function softmax(scores: number[]): number[] {
  const top = Math.max(...scores);
  const raised = scores.map((score) => Math.exp(score - top));
  const total = raised.reduce((sum, value) => sum + value, 0);
  return raised.map((value) => value / total);
}

export interface AttentionResult {
  /** weights[i][j]: the share token i gives to token j. Each row adds up to 1. */
  weights: number[][];
  /** The blend of features each token takes in. */
  output: number[][];
}

/** softmax(QK^T / sqrt(d_k) + mask) V, with V = the states themselves. */
export function attend(states: number[][], head: Head, options: { masked: boolean; scaled: boolean }): AttentionResult {
  const queries = multiply(states, head.query);
  const keys = multiply(states, head.key);
  const divisor = options.scaled ? Math.sqrt(KEY_WIDTH) : 1;
  const weights = queries.map((query, i) =>
    softmax(
      keys.map((key, j) =>
        options.masked && j > i ? -Infinity : query.reduce((sum, value, d) => sum + value * key[d], 0) / divisor,
      ),
    ),
  );
  return { weights, output: multiply(weights, states) };
}
