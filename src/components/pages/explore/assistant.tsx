import Link from "next/link";

import { TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { Facts, TextLink } from "@/components/explore/parts";
import { assistants, assistantsCheckedAt, capabilities, toolById } from "@/lib/explore/content";
import { FEATURE_STATUS_LABELS, featureAnchor, formatDay } from "@/lib/explore/format";
import type { Assistant, Feature } from "@/lib/explore/types";
import { cn } from "@/lib/utils";

const topicsOf = (feature: Feature) =>
  [...new Set([...feature.does.map((id) => capabilities.find((capability) => capability.id === id)!.topic), feature.topic])].filter((id) => id != null);
const isGone = ({ status }: Feature) => status === "ended" || status === "ending";

export function AssistantPage({ assistant }: { assistant: Assistant }) {
  const tool = toolById.get(assistant.tool)!;
  const current = assistant.features.filter((feature) => !isGone(feature));
  const past = assistant.features.filter(isGone);
  const missing = capabilities.filter(({ id }) => !current.some((feature) => feature.does.includes(id)));

  return (
    <article className="px-4 pt-8 pb-16 @3xl:px-6 @3xl:pt-12">
      <p className="text-sm text-muted-foreground"><TextLink href="/explore/assistants">Assistants</TextLink></p>
      <header className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Logo file={tool.logo} name={assistant.name} size={88} />
        <div className="min-w-0">
          <h1 className="font-strata text-4xl leading-none [overflow-wrap:anywhere] @3xl:text-6xl" style={{ fontStretch: "112%" }}>{assistant.name}</h1>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">by {tool.maker}</p>
        </div>
      </header>
      <p className="mt-7 max-w-[56ch] font-serif text-xl leading-relaxed">{assistant.about}</p>

      <div className="mt-10">
        <Facts
          rows={[
            { label: "Plans", value: assistant.plans },
            { label: "Checked", value: formatDay(assistantsCheckedAt) },
            { label: "The maker's own news", value: <TextLink external href={assistant.notes}>{new URL(assistant.notes).hostname.replace(/^www\./, "")}</TextLink> },
          ]}
        />
      </div>

      <Features title="What it can do" features={current} />
      {past.length > 0 && <Features title="Ended, or on its way out" features={past} />}

      {missing.length > 0 && (
        <section aria-labelledby="missing" className="mt-14">
          <h2 id="missing" className="font-strata text-2xl">Not found</h2>
          <p className="mt-2 max-w-[65ch] text-[0.9375rem] leading-relaxed">
            We compare assistants on {capabilities.length} abilities. The pages we read don&apos;t mention {missing.length === 1 ? "this one" : "these"}, though {missing.length === 1 ? "it" : "they"} may exist:
          </p>
          <ul className="mt-2 list-disc pl-5 text-[0.9375rem] leading-relaxed">{missing.map(({ id, title }) => <li key={id}>{title}</li>)}</ul>
        </section>
      )}

      <section aria-labelledby="others" className="mt-14">
        <h2 id="others" className="font-strata text-2xl">Other assistants</h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
          {assistants.filter(({ id }) => id !== assistant.id).map((other) => (
            <li key={other.id}>
              <Link href={`/explore/assistants/${other.id}`} className="flex min-h-10 items-center gap-2.5 rounded-md text-[0.9375rem] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                <Logo file={toolById.get(other.tool)!.logo} name={other.name} size={30} />
                {other.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Features({ title, features }: { title: string; features: Feature[] }) {
  return (
    <section className="mt-14">
      <h2 className="font-strata text-2xl">{title}</h2>
      <ul className="mt-4">
        {features.map((feature) => {
          const topics = topicsOf(feature);
          return (
            <li
              key={feature.name}
              id={featureAnchor(feature.name)}
              className="-mx-4 scroll-mt-12 border-t border-border-soft px-4 py-6 target:bg-accent @3xl:-mx-6 @3xl:px-6 @4xl:grid @4xl:grid-cols-[15rem_minmax(0,1.5fr)_minmax(0,1fr)] @4xl:gap-10"
            >
              <div>
                <h3 className="text-[1.0625rem] font-semibold">{feature.name}</h3>
                <p className="mt-1.5 text-[0.8125rem]">
                  <span className={cn("rounded px-1.5 py-0.5", feature.status === "available" ? "bg-[var(--depth-2)] text-[var(--depth-ink)]" : "bg-warning-soft")}>{FEATURE_STATUS_LABELS[feature.status]}</span>
                </p>
              </div>
              <div className="mt-3 @4xl:mt-0">
                <p className="max-w-[60ch] text-[0.9375rem] leading-relaxed">{feature.what}</p>
                {topics.length > 0 && <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm"><span className="text-muted-foreground">How it works:</span>{topics.map((id) => <TopicLink key={id} id={id} />)}</p>}
              </div>
              <dl className="mt-3 space-y-0.5 text-sm leading-relaxed @4xl:mt-0">
                <div><dt className="inline text-muted-foreground">Who: </dt><dd className="inline">{feature.who}.</dd></div>
                <div><dt className="inline text-muted-foreground">Launched: </dt><dd className="inline">{feature.launched ? formatDay(feature.launched) : "no date found"}</dd></div>
                <div><dt className="inline text-muted-foreground">Source: </dt><dd className="inline"><TextLink external href={feature.source}>{new URL(feature.source).hostname.replace(/^www\./, "")}</TextLink></dd></div>
              </dl>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
