"use client";

import { parseAsStringLiteral, useQueryState } from "nuqs";
import { ChevronDown } from "lucide-react";

import { formatDay } from "@/lib/explore/format";
import type { Era, Milestone, Thread } from "@/lib/explore/types";
import { Choice } from "./labs/parts";
import { Logo } from "./logo";
import { TextLink } from "./parts";
import { pressure, stratum } from "./strata";

export interface TimelineMilestone extends Pick<Milestone, "id" | "date" | "title" | "what" | "why" | "enabled" | "threads"> {
  logo: { file: string; name: string } | null;
  links: { label: string; href: string; external?: boolean }[];
}
export interface TimelineEra extends Era {
  years: string;
  milestones: TimelineMilestone[];
}

const THREADS = ["all", "attention", "experts", "reinforcement", "scaling"] as const satisfies readonly (Thread | "all")[];
const THREAD_LABELS: Record<(typeof THREADS)[number], string> = {
  all: "Everything",
  attention: "Attention",
  experts: "Mixture of experts",
  reinforcement: "Reinforcement learning",
  scaling: "Scaling",
};

/** Eras as layers, newest on top; every event opens in place. */
export function TimelineView({ eras }: { eras: TimelineEra[] }) {
  const [thread, setThread] = useQueryState("thread", parseAsStringLiteral(THREADS).withDefault("all"));
  return (
    <>
      <div className="px-4 pb-8 text-sm @3xl:px-6">
        <Choice label="Follow one idea through the years" value={thread} options={THREADS.map((value) => ({ value, label: THREAD_LABELS[value] }))} onChange={setThread} />
      </div>
      {eras.map((era, i) => {
        const shown = era.milestones.filter(({ threads }) => thread === "all" || threads.includes(thread));
        return (
          <section key={era.id} id={era.id} aria-labelledby={`${era.id}-title`} style={stratum(i + 1)} className="stratum scroll-mt-12 px-4 py-10 @3xl:px-6 @4xl:grid @4xl:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] @4xl:gap-12 @4xl:py-14">
            <header className="mb-6 @4xl:sticky @4xl:top-24 @4xl:mb-0 @4xl:self-start">
              <h2 id={`${era.id}-title`} className="font-strata text-4xl leading-[0.98] @4xl:text-[2.65rem]" style={pressure(i + 1)}>{era.title}</h2>
              <p className="mt-3 text-[0.9375rem]">{era.years}</p>
              <p className="text-[0.9375rem]">{era.models.toLocaleString("en")} models on record</p>
            </header>
            {shown.length === 0 ? (
              <p className="text-[0.9375rem]">Nothing on this thread in these years.</p>
            ) : (
              <ol>
                {shown.map((event) => (
                  <li key={event.id} id={event.id} className="scroll-mt-16 border-t border-current/20 first:border-0">
                    <details className="group">
                      <summary className="grid cursor-pointer list-none grid-cols-[1fr_1.25rem] items-center gap-x-4 rounded-sm py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring @2xl:grid-cols-[9.5rem_1fr_1.25rem] [&::-webkit-details-marker]:hidden">
                        <span className="col-span-2 text-[0.8125rem] tabular-nums @2xl:col-span-1 @2xl:text-sm">{formatDay(event.date)}</span>
                        <span className="flex items-center gap-2.5 text-[1.0625rem] font-semibold decoration-1 underline-offset-4 group-hover:underline">
                          {event.logo && <Logo {...event.logo} size={26} />}
                          {event.title}
                        </span>
                        <ChevronDown className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                      </summary>
                      <div className="max-w-[64ch] pb-6 text-[0.9375rem] leading-relaxed @2xl:ml-[10.5rem]">
                        <p>{event.what}</p>
                        <p className="mt-2">{event.why}</p>
                        <p className="mt-2"><span className="font-semibold">Made possible:</span> {event.enabled}</p>
                        {event.links.length > 0 && (
                          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                            {event.links.map((link) => <TextLink key={link.href} href={link.href} external={link.external}>{link.label}</TextLink>)}
                          </p>
                        )}
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
            )}
          </section>
        );
      })}
    </>
  );
}
