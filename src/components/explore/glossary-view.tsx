"use client";

import { useDeferredValue } from "react";
import { parseAsString, useQueryState } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";
import { TextLink } from "./parts";

export interface GlossaryEntry {
  term: string;
  definition: string;
  /** Only when its topic has a page. */
  topic: { id: string; title: string } | null;
}

/** Digits and symbols share one group. */
const letterOf = (term: string) => (/^[a-z]/i.test(term) ? term[0].toUpperCase() : "0–9");

export function GlossaryView({ entries }: { entries: GlossaryEntry[] }) {
  const [text, setText] = useQueryState("q", parseAsString.withDefault(""));
  const query = useDeferredValue(text).trim().toLowerCase();
  const shown = entries.filter(({ term, definition }) => !query || `${term} ${definition}`.toLowerCase().includes(query));
  // A term that itself matches comes before one that only mentions the word.
  const direct = query ? shown.filter(({ term }) => term.toLowerCase().includes(query)) : [];
  const groups: [string, GlossaryEntry[]][] = query
    ? ([["Terms", direct], ["Mentioned in", shown.filter((entry) => !direct.includes(entry))]] as [string, GlossaryEntry[]][]).filter(([, list]) => list.length > 0)
    : Object.entries(Object.groupBy(shown, ({ term }) => letterOf(term)) as Record<string, GlossaryEntry[]>);

  return (
    <div className="px-4 pb-16 @3xl:px-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-6">
        <SearchInput label="Search the glossary" value={text} onChange={(value) => void setText(value || null)} className="w-full @xl:w-72" />
        {query ? (
          <p role="status" className="text-sm text-muted-foreground">{shown.length} of {entries.length} terms</p>
        ) : (
          <nav aria-label="Letters" className="flex flex-wrap text-sm">
            {groups.map(([letter]) => <a key={letter} href={`#letter-${letter}`} className="flex min-h-8 min-w-7 items-center justify-center rounded-sm px-1.5 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">{letter}</a>)}
          </nav>
        )}
      </div>
      {groups.map(([letter, list]) => (
        <section key={letter} id={`letter-${letter}`} aria-labelledby={`letter-${letter}-title`} className="scroll-mt-12 border-t border-border py-6 @4xl:grid @4xl:grid-cols-[9rem_minmax(0,1fr)] @4xl:gap-8">
          <h2 id={`letter-${letter}-title`} className={`font-strata mb-3 leading-none @4xl:sticky @4xl:top-20 @4xl:self-start ${query ? "text-xl" : "text-4xl"}`}>{letter}</h2>
          <dl className="grid gap-y-5">
            {list.map(({ term, definition, topic }) => (
              <div key={term} className="grid gap-x-8 @2xl:grid-cols-[14rem_minmax(0,1fr)]">
                <dt className="font-semibold">{term}</dt>
                <dd className="max-w-[65ch] text-[0.9375rem] leading-relaxed">
                  {definition}. {topic && <TextLink href={`/explore/topics/${topic.id}`} className="text-sm">{topic.title}</TextLink>}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {shown.length === 0 && <p className="text-muted-foreground">No term matches “{text}”. Try a shorter word.</p>}
    </div>
  );
}
