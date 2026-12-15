import { LineageMap } from "@/components/explore/lineage-map";
import { ModelLink } from "@/components/explore/links";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { models } from "@/lib/explore/content";
import { formatDay } from "@/lib/explore/format";
import type { Model } from "@/lib/explore/types";

/** Families with more than one member, by the id their models carry. */
const NAMES: Record<string, string> = {
  gpt: "GPT", claude: "Claude", gemini: "Gemini", gemma: "Gemma", llama: "Llama", mistral: "Mistral", deepseek: "DeepSeek", qwen: "Qwen", kimi: "Kimi", olmo: "OLMo",
  bert: "BERT and what came from it", t5: "T5 and BART", bloom: "BLOOM and BloombergGPT", "deepmind-lm": "DeepMind's language models", alpha: "DeepMind's Alpha series", alphafold: "AlphaFold",
  moe: "Early mixtures of experts", ssm: "State space models", "diffusion-lm": "Diffusion language models", diffusion: "Image diffusion", "world-model": "World models", "robotics-vla": "Robot models",
  "retrieval-embeddings": "Retrieval and embeddings", "speech-generation": "Speech generation", "static-embeddings": "Word vectors", "contextual-embeddings": "Word vectors in context", convnet: "Convolutional networks", recurrent: "Recurrent networks",
};

const years = [...Map.groupBy(models, (model) => model.date.slice(0, 4))].sort(([a], [b]) => b.localeCompare(a));
/** 2026 is the surface and the first years the floor; the eight shades are spread over the years between. */
const LAYERS = years.map(([year, list], i) => ({
  id: year,
  title: year,
  depth: 1 + Math.round((i / (years.length - 1)) * 7),
  nodes: list.map(({ id, name, logo }) => ({ id, name, logo: logo ?? null })),
}));
const BELOW = Object.fromEntries(models.map(({ id, influencedBy }) => [id, influencedBy]));

const groups = [...Map.groupBy(models, (model) => model.family)];
const FAMILIES = groups.filter(([, list]) => list.length > 1).sort(([, a], [, b]) => b.length - a.length);
const ALONE = groups.filter(([, list]) => list.length === 1).flatMap(([, list]) => list);

export function FamiliesPage() {
  return (
    <>
      <PageIntro title="Model families">
        What each model built on, and what it led to, for the {models.length} with a profile. The links are our reading of papers and announcements, and closed models often don&apos;t say. <TextLink href="#list">Read it as a list</TextLink>
      </PageIntro>
      <LineageMap layers={LAYERS} below={BELOW} start="deepseek-r1" base="/explore/models" words={{ below: "Built on", nothingBelow: "Nothing on record", above: "Led to", nothingAbove: "Nothing on record yet", all: "Pick another, by year" }} />
      <section id="list" aria-labelledby="list-title" className="scroll-mt-12 px-4 py-16 @3xl:px-6">
        <h2 id="list-title" className="font-strata text-3xl leading-[1.05] @3xl:text-4xl">The same as a list</h2>
        <div className="mt-8 gap-x-12 @3xl:columns-2 @6xl:columns-3">
          {FAMILIES.map(([id, list]) => <Family key={id} title={NAMES[id] ?? list[0].name} models={list} />)}
          <Family title="One of a kind here" models={ALONE} />
        </div>
      </section>
    </>
  );
}

const Family = ({ title, models: list }: { title: string; models: Model[] }) => (
  <section className="mb-9">
    <h3 className="font-strata break-after-avoid text-xl">{title}</h3>
    <ul className="mt-2">
      {list.map((model) => (
        <li key={model.id} className="break-inside-avoid border-t border-border-soft py-2 text-[0.9375rem]">
          <ModelLink id={model.id} /> <span className="text-[0.8125rem] text-muted-foreground">{formatDay(model.date)}</span>
          {model.influencedBy.length > 0 && (
            <span className="block text-sm text-muted-foreground">
              Built on {model.influencedBy.map((id, i) => <span key={id}>{i > 0 && ", "}<TextLink href={`/explore/models/${id}`} prefetch={false}>{models.find((other) => other.id === id)!.name}</TextLink></span>)}
            </span>
          )}
        </li>
      ))}
    </ul>
  </section>
);
