import { authorsOf } from "@/components/explore/parts";
import { catalogue } from "@/lib/explore/catalogue";
import { assistants, glossary, labs, modelById, models, papers, paths, roadmaps, toolById, tools, topics, updates } from "@/lib/explore/content";
import { anchorOf, formatDay } from "@/lib/explore/format";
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
    ...paths.map((path) => ({ kind: "Path" as const, title: path.title, text: `${path.audience}. ${path.outcome}`, href: `/explore/paths/${path.id}` })),
    ...roadmaps.map(({ id, title, aliases, stages }) => ({ kind: "Roadmap" as const, title, text: stages.map((stage) => stage.title).join(", "), href: `/explore/roadmaps/${id}`, aliases })),
    ...labs.map((lab) => ({ kind: "Lab" as const, title: lab.question, text: lab.what, href: `/explore/labs/${lab.id}`, aliases: lab.title.toLowerCase() })),
    ...assistants.flatMap(({ id, name, about, tool, features }) => {
      const entry = { kind: "Assistant" as const, href: `/explore/assistants/${id}`, logo: toolById.get(tool)!.logo ?? null };
      return [
        { ...entry, title: name, text: about },
        ...features.map((feature) => ({ ...entry, title: feature.name, text: `${name}. ${feature.what}`, href: `${entry.href}#${anchorOf(feature.name)}` })),
      ];
    }),
    ...models.map((model) => ({
      kind: "Model" as const,
      title: model.name,
      text: `${model.developer}. ${model.significance}`,
      href: `/explore/models/${model.id}`,
      logo: model.logo ?? null,
    })),
    // After the profiled ones, so those come first among equal matches.
    ...catalogue.filter(({ id }) => !modelById.has(id)).map((model) => ({
      kind: "Model" as const,
      title: model.name,
      text: [model.developer || "Maker not recorded", model.date.slice(0, 4)].filter(Boolean).join(", "),
      href: `/explore/models/${model.id}`,
      logo: model.logo ?? null,
    })),
    ...tools.map((tool) => ({
      kind: "Tool" as const,
      title: tool.name,
      text: `${tool.maker}. ${tool.what}`,
      href: `/explore/tools/${tool.id}`,
      logo: tool.logo ?? null,
    })),
    ...updates.map((update) => ({ kind: "News" as const, title: update.title, text: `${formatDay(update.date)}. ${update.summary}`, href: `/explore/new#${anchorOf(update.title)}`, logo: update.logo })),
    ...papers.map((paper) => ({ kind: "Paper" as const, title: paper.title, text: `${authorsOf(paper.authors, 2)}, ${paper.published.slice(0, 4)}`, href: `/explore/papers?q=${encodeURIComponent(paper.title)}` })),
    ...glossary.map((term) => ({
      kind: "Term" as const,
      title: term.term,
      text: term.definition,
      href: `/explore/glossary?q=${encodeURIComponent(term.term)}`,
    })),
  ];
  return Response.json(entries);
}
