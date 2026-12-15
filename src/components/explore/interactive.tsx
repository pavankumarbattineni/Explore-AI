"use client";

import dynamic from "next/dynamic";

/** Labs and figures by the id a topic's text names. Each loads only where it is used. */
const PARTS: Record<string, React.ComponentType> = {
  attention: dynamic(() => import("./labs/attention-lab").then((m) => m.AttentionLab)),
  tokenizer: dynamic(() => import("./labs/tokenizer-lab").then((m) => m.TokenizerLab)),
  decoding: dynamic(() => import("./labs/decoding-lab").then((m) => m.DecodingLab)),
  "kv-cache": dynamic(() => import("./labs/kv-cache-lab").then((m) => m.KvCacheLab)),
  preference: dynamic(() => import("./labs/preference-lab").then((m) => m.PreferenceLab)),
  embedding: dynamic(() => import("./labs/embedding-figure").then((m) => m.EmbeddingFigure)),
  transformer: dynamic(() => import("./labs/transformer-figure").then((m) => m.TransformerFigure)),
  loss: dynamic(() => import("./labs/loss-figure").then((m) => m.LossFigure)),
  pipeline: dynamic(() => import("./labs/pipeline-figure").then((m) => m.PipelineFigure)),
  context: dynamic(() => import("./labs/context-figure").then((m) => m.ContextFigure)),
  agent: dynamic(() => import("./labs/agent-figure").then((m) => m.AgentFigure)),
};

export function Interactive({ id }: { id: string }) {
  const Part = PARTS[id];
  return Part ? <Part /> : null;
}
