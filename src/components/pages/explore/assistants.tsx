import Link from "next/link";

import { TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { assistants, assistantsCheckedAt, capabilities, toolById } from "@/lib/explore/content";
import { FEATURE_STATUS_LABELS, featureAnchor, formatDay } from "@/lib/explore/format";
import type { Assistant, FeatureStatus } from "@/lib/explore/types";
import { cn } from "@/lib/utils";

const logoOf = (assistant: Assistant) => toolById.get(assistant.tool)!.logo;

/** The deeper the green, the more people can use it. */
const FILL: Record<FeatureStatus, string> = {
  available: "border border-transparent bg-[var(--depth-4)] text-[var(--depth-ink)]",
  rolling: "border border-transparent bg-[var(--depth-2)] text-[var(--depth-ink)]",
  beta: "border border-[var(--depth-4)]",
  preview: "border border-[var(--depth-4)]",
  ending: "border border-dashed border-border text-muted-foreground",
  ended: "border border-dashed border-border text-muted-foreground",
};
const LEGEND: { status: FeatureStatus; label: string }[] = [
  { status: "available", label: "Available" },
  { status: "rolling", label: "Arriving gradually" },
  { status: "beta", label: "Beta or preview" },
  { status: "ended", label: "Ended" },
];

const LATEST = assistants
  .flatMap((assistant) => assistant.features.map((feature) => ({ assistant, feature })))
  .filter(({ feature }) => feature.launched.length === 10 && feature.status !== "ended")
  .sort((a, b) => b.feature.launched.localeCompare(a.feature.launched))
  .slice(0, 8);

export function AssistantsPage() {
  return (
    <>
      <PageIntro title="Assistants">
        What {assistants.length} assistants can do, side by side, mostly from their makers&apos; own pages. Checked on {formatDay(assistantsCheckedAt)}. These features change almost every week, so follow the source before you pay for one.
      </PageIntro>

      <ul className="grid gap-x-10 px-4 pb-14 @2xl:grid-cols-2 @3xl:px-6 @6xl:grid-cols-4">
        {assistants.map((assistant) => (
          <li key={assistant.id} className="border-t border-border-soft">
            <Link href={`/explore/assistants/${assistant.id}`} className="group flex h-full items-start gap-3.5 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Logo file={logoOf(assistant)} name={assistant.name} size={44} />
              <span className="min-w-0">
                <span className="block font-semibold underline-offset-4 group-hover:underline">{assistant.name}</span>
                <span className="block text-[0.8125rem] text-muted-foreground">{toolById.get(assistant.tool)!.maker}, {assistant.features.length} features</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="compare">
        <div className="px-4 @3xl:px-6">
          <h2 id="compare" className="font-strata text-3xl leading-[1.05] @3xl:text-4xl">Who can do what</h2>
          <p className="mt-3 max-w-[65ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
            Each box is a feature; open it to see who gets it and where we read it. “None found” means the pages we read don&apos;t mention one. It may still exist.
          </p>
          <ul aria-label="Colours" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem]">
            {LEGEND.map(({ status, label }) => (
              <li key={status} className="flex items-center gap-2"><span aria-hidden="true" className={cn("size-4 rounded", FILL[status])} />{label}</li>
            ))}
          </ul>
        </div>
        <div tabIndex={0} role="region" aria-labelledby="compare" className="mt-6 overflow-x-auto pb-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
          <table className="w-full min-w-[74rem] table-fixed border-separate border-spacing-0 text-left text-[0.8125rem]">
            <caption className="sr-only">Abilities of each assistant, with the feature that provides it and its status</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 w-32 bg-background @3xl:w-44"><span className="sr-only">Ability</span></th>
                {assistants.map((assistant) => (
                  <th key={assistant.id} scope="col" className="px-1.5 pb-3 align-bottom font-semibold">
                    <Link href={`/explore/assistants/${assistant.id}`} className="flex flex-col gap-1.5 rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                      <Logo file={logoOf(assistant)} name={assistant.name} size={32} />
                      {assistant.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capabilities.map((capability) => (
                <tr key={capability.id}>
                  <th scope="row" className="sticky left-0 z-10 border-t border-border-soft bg-background py-3 pr-3 pl-4 align-top text-sm leading-snug font-medium @3xl:pl-6">
                    {capability.topic ? <TopicLink id={capability.topic}>{capability.title}</TopicLink> : capability.title}
                  </th>
                  {assistants.map((assistant) => {
                    const found = assistant.features.filter((feature) => feature.does.includes(capability.id));
                    // What has ended matters only where nothing took its place.
                    const alive = found.filter(({ status }) => status !== "ended");
                    return (
                      <td key={assistant.id} className="border-t border-border-soft p-1.5 align-top">
                        {found.length === 0 ? (
                          <span className="block px-2 py-1.5 text-muted-foreground">None found</span>
                        ) : (
                          <ul className="space-y-1">
                            {(alive.length ? alive : found).map((feature) => (
                              <li key={feature.name}>
                                <Link
                                  href={`/explore/assistants/${assistant.id}#${featureAnchor(feature.name)}`}
                                  prefetch={false}
                                  title={feature.what}
                                  className={cn("block rounded-md px-2 py-1.5 leading-snug underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring", FILL[feature.status])}
                                >
                                  {feature.name}
                                  <span className="sr-only">, {FEATURE_STATUS_LABELS[feature.status]}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="latest" className="grid gap-6 px-4 py-16 @3xl:px-6 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] @5xl:gap-12">
        <h2 id="latest" className="font-strata text-3xl leading-[1.05] @3xl:text-4xl">The newest features</h2>
        <ol>
          {LATEST.map(({ assistant, feature }) => (
            <li key={assistant.id + feature.name} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border-soft py-5 first:pt-0 last:border-0">
              <Logo file={logoOf(assistant)} name={assistant.name} size={40} />
              <div>
                <p className="text-[0.8125rem] text-muted-foreground">{formatDay(feature.launched)}, {assistant.name}</p>
                <h3 className="text-[1.0625rem] font-semibold"><TextLink href={`/explore/assistants/${assistant.id}#${featureAnchor(feature.name)}`}>{feature.name}</TextLink></h3>
                <p className="mt-1 max-w-[65ch] text-[0.9375rem] leading-relaxed">{feature.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
