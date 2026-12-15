export interface Shape {
  width: number;
  layers: number;
  heads: number;
  vocabulary: number;
  context: number;
}

export const GPT_MODELS: { value: string; label: string; shape: Shape }[] = [
  { value: "gpt2", label: "GPT-2 small", shape: { width: 768, layers: 12, heads: 12, vocabulary: 50257, context: 1024 } },
  { value: "gpt2xl", label: "GPT-2 XL", shape: { width: 1600, layers: 48, heads: 25, vocabulary: 50257, context: 1024 } },
  { value: "gpt3", label: "GPT-3", shape: { width: 12288, layers: 96, heads: 96, vocabulary: 50257, context: 2048 } },
];

export interface Stage {
  id: "ids" | "embed" | "attention" | "mlp" | "scores";
  name: string;
  /** The table of numbers that comes out, as rows × columns. */
  out: string;
  parameters: number;
  about: string;
}

const n = (value: number) => value.toLocaleString("en-GB");

/** A GPT-2-style network, part by part, for a text of `tokens` tokens. */
export function stages({ width: d, layers, heads, vocabulary, context }: Shape, tokens: number): Stage[] {
  return [
    { id: "ids", name: "Token numbers", out: n(tokens), parameters: 0, about: "The text as a list of whole numbers, one per token." },
    { id: "embed", name: "Embedding", out: `${n(tokens)} × ${n(d)}`, parameters: (vocabulary + context) * d, about: `Each number fetches its row of ${n(d)} values, and the row for its place in the text is added.` },
    { id: "attention", name: `Attention, ${layers} times`, out: `${n(tokens)} × ${n(d)}`, parameters: layers * (4 * d * d + 6 * d), about: `Tokens look at earlier tokens, through ${heads} heads of ${n(d / heads)} values each. The shape stays the same.` },
    { id: "mlp", name: `Feed-forward, ${layers} times`, out: `${n(tokens)} × ${n(d)}`, parameters: layers * (8 * d * d + 7 * d), about: `Each token is worked on by itself: widened to ${n(4 * d)} values, bent, and narrowed again. Two thirds of every layer's weights are here.` },
    { id: "scores", name: "Scores for the next token", out: `${n(tokens)} × ${n(vocabulary)}`, parameters: 2 * d, about: "One score for each entry in the vocabulary. It uses the embedding table a second time, so it needs almost no weights of its own." },
  ];
}

export const parameterCount = (shape: Shape) => stages(shape, 1).reduce((sum, stage) => sum + stage.parameters, 0);
