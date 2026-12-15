"use client";

import Link from "next/link";
import { useDeferredValue } from "react";
import { parseAsString, useQueryStates } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui";
import { ACCESS_LABELS, formatDay, sentence } from "@/lib/explore/format";
import type { Model } from "@/lib/explore/types";
import { FilterSelect } from "./filter-select";
import { Logo } from "./logo";

export type ModelEntry = Pick<Model, "id" | "name" | "developer" | "date" | "category" | "access" | "significance" | "logo">;

const filters = {
  q: parseAsString.withDefault(""),
  kind: parseAsString.withDefault(""),
  access: parseAsString.withDefault(""),
};

/** Models by year, newest first. */
export function ModelsView({ models }: { models: ModelEntry[] }) {
  const [filter, setFilter] = useQueryStates(filters);
  const query = useDeferredValue(filter.q).trim().toLowerCase();
  const shown = models.filter(
    (model) =>
      (!filter.kind || model.category === filter.kind) &&
      (!filter.access || model.access === filter.access) &&
      (!query || `${model.name} ${model.developer} ${model.significance}`.toLowerCase().includes(query)),
  );
  const years = Object.entries(Object.groupBy(shown, (model) => model.date.slice(0, 4))).sort(([a], [b]) => Number(b) - Number(a));
  const kinds = [...new Set(models.map((model) => model.category))].sort();
  const accesses = Object.keys(ACCESS_LABELS).filter((id) => models.some((model) => model.access === id));
  const active = Boolean(filter.q || filter.kind || filter.access);

  return (
    <>
      <div role="search" className="flex flex-wrap items-center gap-2 px-4 pb-6 @3xl:px-6">
        <SearchInput label="Search models" value={filter.q} onChange={(q) => void setFilter({ q: q || null })} className="w-full @xl:w-72" />
        <FilterSelect label="Kind" value={filter.kind} onChange={(kind) => void setFilter({ kind: kind || null })} options={kinds.map((id) => ({ value: id, label: sentence(id) }))} />
        <FilterSelect label="Access" value={filter.access} onChange={(access) => void setFilter({ access: access || null })} options={accesses.map((id) => ({ value: id, label: ACCESS_LABELS[id] }))} />
        {active && <Button type="button" variant="ghost" onClick={() => void setFilter(null)}>Clear</Button>}
        <p className="text-sm text-muted-foreground @xl:ml-auto" role="status">{shown.length} of {models.length} models</p>
      </div>
      {years.map(([year, list]) => (
        <section key={year} aria-labelledby={`year-${year}`} className="border-t border-border px-4 py-8 @3xl:px-6 @4xl:grid @4xl:grid-cols-[9rem_minmax(0,1fr)] @4xl:gap-8">
          <h2 id={`year-${year}`} className="font-strata mb-2 text-4xl leading-none tabular-nums @4xl:sticky @4xl:top-20 @4xl:self-start">{year}</h2>
          <ul>
            {list!.map((model) => (
              <li key={model.id} className="border-t border-border-soft first:border-0">
                <Link href={`/explore/models/${model.id}`} prefetch={false} className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 rounded-sm py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-ring @3xl:grid-cols-[2.5rem_15rem_minmax(0,1fr)]">
                  <Logo file={model.logo} name={model.developer} size={40} />
                  <span>
                    <span className="block text-[1.0625rem] font-semibold underline-offset-4 group-hover:underline">{model.name}</span>
                    <span className="block text-[0.8125rem] text-muted-foreground">{model.developer}{model.date.length > 4 && `, ${formatDay(model.date).replace(` ${year}`, "")}`}</span>
                  </span>
                  <span className="col-span-2 text-sm leading-normal @3xl:col-span-1">{model.significance}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {shown.length === 0 && <p className="px-4 pb-16 text-muted-foreground @3xl:px-6">No model matches. Try a shorter word, or clear a filter.</p>}
    </>
  );
}
