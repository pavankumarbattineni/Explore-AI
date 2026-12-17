import Link from "next/link";

import { Core } from "@/components/explore/core";
import { HeroSearch } from "@/components/explore/hero-search";
import { Interactive } from "@/components/explore/interactive";
import { Logo } from "@/components/explore/logo";
import { TextLink } from "@/components/explore/parts";
import { pressure, stratum } from "@/components/explore/strata";
import { TokenDescent } from "@/components/explore/token-descent";
import { assistants, categoryById, eras, labs, layers, paths, roadmaps, toolById, tools, topicById, updates, writtenTopics } from "@/lib/explore/content";
import { formatDay } from "@/lib/explore/format";

/** Topics outside the seven steps of "Follow one token". */
const FURTHER = ["history-of-ai", "training-pipeline", "dpo", "context-engineering", "agents"];

/** Marks shown for each layer of the tool stack: widely recognised, in no order of merit. */
const WALL: Record<string, string[]> = {
  application: ["chatgpt", "claude-app", "gemini-app", "microsoft-copilot", "perplexity", "cursor", "claude-code", "github-copilot", "midjourney", "elevenlabs", "n8n", "suno"],
  orchestration: ["langchain", "langgraph", "crewai", "llamaindex", "openai-agents-sdk", "google-adk", "pydantic-ai", "mcp", "temporal", "playwright", "docker", "e2b"],
  context: ["pinecone", "qdrant", "weaviate", "chroma", "milvus", "elasticsearch", "redis", "neo4j", "firecrawl", "tavily", "mem0", "supabase"],
  operations: ["langfuse", "langsmith", "weights-and-biases", "mlflow", "phoenix", "promptfoo", "ragas", "litellm", "openrouter", "airflow", "databricks", "arena"],
  models: ["hugging-face", "openai-platform", "claude-platform", "gemini-api", "amazon-bedrock", "ollama", "vllm", "llama-cpp", "groq", "together-ai", "replicate", "jupyter"],
  training: ["pytorch", "tensorflow", "jax", "transformers", "unsloth", "scikit-learn", "pandas", "numpy", "opencv", "spark", "xgboost", "ros2"],
  hardware: ["cuda", "google-tpu", "rocm", "mojo", "tinygrad", "coreweave", "lambda", "runpod"],
  learning: ["claude-academy", "deeplearning-ai", "coursera", "openai-academy", "hugging-face-learn", "google-ml-crash-course", "langchain-academy", "generative-ai-for-beginners", "d2l", "fastbook"],
};
const toolCount = (layer: string) => tools.filter((tool) => categoryById.get(tool.category)?.layer === layer).length;

const TITLE = "font-strata text-3xl leading-[1.05] @3xl:text-5xl";

export function ExploreHomePage() {
  return (
    <>
      <section className="grid @5xl:min-h-[min(calc(100dvh-3rem),64rem)] @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col justify-center gap-6 px-4 py-12 @3xl:px-6 @5xl:py-10 @5xl:pr-12">
          <h1 className="font-strata text-[clamp(2.6rem,7cqi,6rem)] leading-[0.94]" style={{ fontStretch: "118%" }}>
            How AI works, from 1943 to today
          </h1>
          <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-muted-foreground">
            Every idea explained three times: in plain words, in working detail and in maths. Stop where you have enough.
          </p>
          <HeroSearch />
        </div>
        <Core eras={eras} tall className="@5xl:h-full" />
      </section>

      <section aria-labelledby="descent" className="pt-20">
        <div className="px-4 pb-8 @3xl:px-6">
          <h2 id="descent" className={TITLE}>Follow three words through a model</h2>
          <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
            This is what happens to “The cup fell” between pressing Enter and the next word. Each step is a topic.
          </p>
        </div>
        <TokenDescent />
      </section>

      <section aria-labelledby="try" className="grid gap-8 px-4 py-20 @3xl:px-6 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] @5xl:gap-12">
        <div>
          <h2 id="try" className={TITLE}>Try the step that changed everything</h2>
          <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
            What slipped, the cup or the fall? You know without thinking. Attention is how a model finds out, and you can run it here.
          </p>
          <p className="mt-4"><TextLink href="/explore/topics/attention">Read about attention</TextLink></p>
          <p className="mt-2"><TextLink href="/explore/labs">Open all {labs.length} labs</TextLink></p>
        </div>
        <Interactive id="attention" />
      </section>

      <section aria-labelledby="paths" className="px-4 pb-20 @3xl:px-6">
        <h2 id="paths" className={TITLE}>Start from what you want to do</h2>
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">Each path puts the right topics in the right order, and remembers how far you got.</p>
        <ul className="mt-8 grid gap-x-10 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {paths.map((path) => (
            <li key={path.id} className="border-t border-border-soft">
              <Link href={`/explore/paths/${path.id}`} prefetch={false} className="group block h-full rounded-sm py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="block text-[1.0625rem] font-semibold underline-offset-4 group-hover:underline">{path.title}</span>
                <span className="block text-sm text-muted-foreground">{path.audience}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roadmaps" className="px-4 pb-20 @3xl:px-6">
        <h2 id="roadmaps" className={TITLE}>Or from the job you want</h2>
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
          {roadmaps.length} roles and what to learn for each, in order: <TextLink href="/explore/roadmaps">see all the roadmaps</TextLink>.
        </p>
        <ul className="mt-7 flex max-w-6xl flex-wrap gap-x-8 gap-y-2">
          {roadmaps.map(({ id, title }) => (
            <li key={id}>
              <Link href={`/explore/roadmaps/${id}`} prefetch={false} className="font-strata block rounded-sm py-1 text-2xl leading-tight decoration-2 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring" style={{ fontStretch: "75%" }}>{title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="further" className="bg-[var(--depth-8)] px-4 py-16 text-white @3xl:px-6">
        <h2 id="further" className={TITLE}>From a predictor to something that acts</h2>
        <ul className="mt-8">
          {FURTHER.map((id) => {
            const topic = topicById.get(id)!;
            return (
              <li key={id}>
                <Link
                  href={`/explore/topics/${id}`}
                  className="group grid gap-x-8 gap-y-1 border-t border-white/20 py-5 outline-none focus-visible:ring-2 focus-visible:ring-ring @3xl:grid-cols-2 @3xl:items-baseline"
                >
                  <span className="font-strata text-2xl leading-tight decoration-2 underline-offset-4 group-hover:underline">{topic.title}</span>
                  <span className="text-[0.9375rem] text-white/85">{topic.summary}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-[0.9375rem] text-white/85">
          <TextLink href="/explore/topics">See all {writtenTopics.length} topics</TextLink>
        </p>
      </section>

      <section aria-labelledby="tools" className="pt-20">
        <div className="px-4 pb-8 @3xl:px-6">
          <h2 id="tools" className={TITLE}>What people build with</h2>
          <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
            {tools.length} tools, from what you click down to the chips. Being listed is not a recommendation.
          </p>
        </div>
        <ul>
          {layers.map((layer, i) => (
            <li key={layer.id} style={stratum(i + 1)} className="stratum grid items-center gap-x-8 gap-y-3 px-4 py-4 @3xl:px-6 @4xl:grid-cols-[17rem_1fr]">
              <Link href={`/explore/tools#${layer.id}`} className="group rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="font-strata block text-xl leading-tight decoration-2 underline-offset-4 group-hover:underline" style={pressure(i + 1)}>{layer.title}</span>
                <span className="text-[0.8125rem]">{toolCount(layer.id)} {layer.id === "learning" ? "resources" : "tools"}</span>
              </Link>
              <ul className="flex flex-wrap gap-2">
                {WALL[layer.id].map((id) => {
                  const tool = toolById.get(id)!;
                  return (
                    <li key={id}>
                      <Link href={`/explore/tools/${id}`} prefetch={false} aria-label={tool.name} title={tool.name} className="block rounded-[22%] outline-none hover:ring-2 hover:ring-current focus-visible:ring-2 focus-visible:ring-ring">
                        <Logo file={tool.logo} name={tool.name} size={44} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="assistants" className="px-4 pt-20 @3xl:px-6">
        <h2 id="assistants" className={TITLE}>What the assistants can do now</h2>
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">
          Agents that stay on, whiteboards, control of your computer: <TextLink href="/explore/assistants">compare all {assistants.length} side by side</TextLink>.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
          {assistants.map(({ id, name, tool }) => (
            <li key={id}>
              <Link href={`/explore/assistants/${id}`} className="flex min-h-11 items-center gap-3 rounded-md font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                <Logo file={toolById.get(tool)!.logo} name={name} size={44} />
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="news" className="grid gap-8 px-4 py-20 @3xl:px-6 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] @5xl:gap-12">
        <div>
          <h2 id="news" className={TITLE}>What changed lately</h2>
          <p className="mt-4"><TextLink href="/explore/new">See all {updates.length} changes</TextLink></p>
        </div>
        <ol>
          {updates.slice(0, 5).map((update) => (
            <li key={update.title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border-soft py-5 first:pt-0 last:border-0">
              <Logo file={update.logo} name={update.title} size={40} />
              <div>
                <p className="text-[0.8125rem] text-muted-foreground">{formatDay(update.date)}</p>
                <h3 className="text-[1.0625rem] font-semibold"><TextLink external href={update.sources[0]}>{update.title}</TextLink></h3>
                <p className="mt-1 max-w-[65ch] text-[0.9375rem] leading-relaxed">{update.summary} {update.why}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
