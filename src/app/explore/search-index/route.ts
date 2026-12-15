import { catalogue } from "@/lib/explore/catalogue";
import { assistants, glossary, modelById, models, toolById, tools, topics } from "@/lib/explore/content";
import { featureAnchor } from "@/lib/explore/format";
import type { SearchEntry } from "@/lib/explore/search";

/** Everything Explore's search looks through; fetched when the search first opens. */
export const dynamic = "force-static";

const ALIASES: Record<string, string> = {
  tokenization: "bpe,tokenizer,tokens,byte pair encoding",
  embeddings: "embedding,vectors",
  attention: "self attention,qkv,query key value",
  transformer: "transformers",
  "next-token-prediction": "cross entropy,perplexity,loss,logits",
  decoding: "temperature,top p,top-p,top k,min p,sampling,nucleus sampling",
  "kv-cache": "kv caching,key value cache,prompt caching",
  "training-pipeline": "pretraining,fine tuning,fine-tuning,post training",
  dpo: "direct preference optimization,rlhf,ipo,kto,orpo,simpo",
  "context-engineering": "context window,compaction",
  agents: "ai agents,agent,agentic ai",
  "history-of-ai": "history,ai winter",
};

export function GET() {
  const entries: SearchEntry[] = [
    ...topics.map((topic) => ({
      kind: "Topic" as const,
      title: topic.title,
      text: topic.summary,
      href: topic.written ? `/explore/topics/${topic.id}` : `/explore/topics#${topic.id}`,
      aliases: ALIASES[topic.id] ?? topic.id.replaceAll("-", " "),
    })),
    ...assistants.flatMap(({ id, name, about, tool, features }) => {
      const entry = { kind: "Assistant" as const, href: `/explore/assistants/${id}`, logo: toolById.get(tool)!.logo };
      return [
        { ...entry, title: name, text: about },
        ...features.map((feature) => ({ ...entry, title: feature.name, text: `${name}. ${feature.what}`, href: `${entry.href}#${featureAnchor(feature.name)}` })),
      ];
    }),
    ...models.map((model) => ({
      kind: "Model" as const,
      title: model.name,
      text: `${model.developer}. ${model.significance}`,
      href: `/explore/models/${model.id}`,
      logo: model.logo,
    })),
    // After the profiled ones, so those come first among equal matches.
    ...catalogue.filter(({ id }) => !modelById.has(id)).map((model) => ({
      kind: "Model" as const,
      title: model.name,
      text: [model.developer || "Maker not recorded", model.date.slice(0, 4)].filter(Boolean).join(", "),
      href: `/explore/models/${model.id}`,
      logo: model.logo,
    })),
    ...tools.map((tool) => ({
      kind: "Tool" as const,
      title: tool.name,
      text: `${tool.maker}. ${tool.what}`,
      href: `/explore/tools/${tool.id}`,
      logo: tool.logo,
    })),
    ...glossary.map((term) => ({
      kind: "Term" as const,
      title: term.term,
      text: term.definition,
      href: `/explore/glossary?q=${encodeURIComponent(term.term)}`,
    })),
  ];
  return Response.json(entries);
}
