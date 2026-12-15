"use client";

import dynamic from "next/dynamic";

/** Labs and figures by the id a topic's text names. Each loads only where it is used. */
const PARTS: Record<string, React.ComponentType> = {
  attention: dynamic(() => import("./labs/attention-lab").then((m) => m.AttentionLab)),
  tokenizer: dynamic(() => import("./labs/tokenizer-lab").then((m) => m.TokenizerLab)),
  decoding: dynamic(() => import("./labs/decoding-lab").then((m) => m.DecodingLab)),
  "kv-cache": dynamic(() => import("./labs/kv-cache-lab").then((m) => m.KvCacheLab)),
  preference: dynamic(() => import("./labs/preference-lab").then((m) => m.PreferenceLab)),
  "backprop-graph": dynamic(() => import("./labs/backprop-graph-lab").then((m) => m.BackpropGraphLab)),
  convolution: dynamic(() => import("./labs/convolution-lab").then((m) => m.ConvolutionLab)),
  grpo: dynamic(() => import("./labs/grpo-lab").then((m) => m.GrpoLab)),
  lora: dynamic(() => import("./labs/lora-lab").then((m) => m.LoraLab)),
  "neuron-playground": dynamic(() => import("./labs/neuron-playground-lab").then((m) => m.NeuronPlaygroundLab)),
  position: dynamic(() => import("./labs/position-lab").then((m) => m.PositionLab)),
  "ppo-clip": dynamic(() => import("./labs/ppo-clip-lab").then((m) => m.PpoClipLab)),
  quantizer: dynamic(() => import("./labs/quantizer-lab").then((m) => m.QuantizerLab)),
  "scaling-laws": dynamic(() => import("./labs/scaling-laws-lab").then((m) => m.ScalingLawsLab)),
  speculative: dynamic(() => import("./labs/speculative-lab").then((m) => m.SpeculativeLab)),
  "agent-loop": dynamic(() => import("./labs/agent-loop-lab").then((m) => m.AgentLoopLab)),
  "context-budget": dynamic(() => import("./labs/context-budget-lab").then((m) => m.ContextBudgetLab)),
  diffusion: dynamic(() => import("./labs/diffusion-lab").then((m) => m.DiffusionLab)),
  "embedding-map": dynamic(() => import("./labs/embedding-map-lab").then((m) => m.EmbeddingMapLab)),
  "loss-training": dynamic(() => import("./labs/loss-training-lab").then((m) => m.LossTrainingLab)),
  "moe-router": dynamic(() => import("./labs/moe-router-lab").then((m) => m.MoeRouterLab)),
  parallelism: dynamic(() => import("./labs/parallelism-lab").then((m) => m.ParallelismLab)),
  retrieval: dynamic(() => import("./labs/retrieval-lab").then((m) => m.RetrievalLab)),
  "training-recipes": dynamic(() => import("./labs/training-recipes-lab").then((m) => m.TrainingRecipesLab)),
  "transformer-xray": dynamic(() => import("./labs/transformer-xray-lab").then((m) => m.TransformerXrayLab)),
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
