"use client";

import Link from "next/link";
import { useDeferredValue } from "react";
import { parseAsString, useQueryStates } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui";
import { OPENNESS_LABELS, STATUS_LABELS } from "@/lib/explore/format";
import type { Category, Layer, Openness, Tool, ToolStatus } from "@/lib/explore/types";
import { FilterSelect } from "./filter-select";
import { Logo } from "./logo";
import { pressure, stratum } from "./strata";

export type ToolEntry = Pick<Tool, "id" | "name" | "maker" | "category" | "openness" | "what" | "status" | "logo">;

interface ToolsViewProps {
  layers: Layer[];
  categories: Category[];
  /** In alphabetical order. */
  tools: ToolEntry[];
}

const filters = {
  q: parseAsString.withDefault(""),
  category: parseAsString.withDefault(""),
  openness: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
};
const options = (labels: Record<string, string>) => Object.entries(labels).map(([value, label]) => ({ value, label }));

/** Every tool on its layer of the stack; with a filter, the matches as a list. */
export function ToolsView({ layers, categories, tools }: ToolsViewProps) {
  const [filter, setFilter] = useQueryStates(filters);
  const query = useDeferredValue(filter.q).trim().toLowerCase();
  const active = Boolean(query || filter.category || filter.openness || filter.status);
  const shown = tools.filter(
    (tool) =>
      (!filter.category || tool.category === filter.category) &&
      (!filter.openness || tool.openness === (filter.openness as Openness)) &&
      (!filter.status || tool.status === (filter.status as ToolStatus)) &&
      (!query || `${tool.name} ${tool.maker} ${tool.what}`.toLowerCase().includes(query)),
  );
  const titleOf = new Map(categories.map(({ id, title }) => [id, title]));

  return (
    <>
      <div role="search" className="flex flex-wrap items-center gap-2 px-4 pb-6 @3xl:px-6">
        <SearchInput label="Search tools" value={filter.q} onChange={(q) => void setFilter({ q: q || null })} className="w-full @xl:w-72" />
        <FilterSelect label="Kind" value={filter.category} onChange={(category) => void setFilter({ category: category || null })} options={categories.map(({ id, title }) => ({ value: id, label: title }))} />
        <FilterSelect label="Licence" value={filter.openness} onChange={(openness) => void setFilter({ openness: openness || null })} options={options(OPENNESS_LABELS)} />
        <FilterSelect label="Status" value={filter.status} onChange={(status) => void setFilter({ status: status || null })} options={options(STATUS_LABELS)} />
        {active && <Button type="button" variant="ghost" onClick={() => void setFilter(null)}>Clear</Button>}
        <p className="text-sm text-muted-foreground @xl:ml-auto" role="status">{shown.length} of {tools.length} tools</p>
      </div>

      {active ? (
        <ul className="grid gap-x-10 px-4 pb-16 @3xl:grid-cols-2 @3xl:px-6 @6xl:grid-cols-3">
          {shown.map((tool) => (
            <li key={tool.id} className="border-t border-border-soft">
              <Link href={`/explore/tools/${tool.id}`} prefetch={false} className="group flex h-full items-start gap-3.5 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Logo file={tool.logo} name={tool.name} size={40} />
                <span className="min-w-0">
                  <span className="block font-semibold underline-offset-4 group-hover:underline">{tool.name}</span>
                  <span className="block text-sm leading-normal">{tool.what}</span>
                  <span className="mt-1 block text-[0.8125rem] text-muted-foreground">
                    {titleOf.get(tool.category)}{tool.status !== "active" && `. ${STATUS_LABELS[tool.status]}`}
                  </span>
                </span>
              </Link>
            </li>
          ))}
          {shown.length === 0 && <li className="py-10 text-muted-foreground">No tool matches. Try a shorter word, or clear a filter.</li>}
        </ul>
      ) : (
        layers.map((layer, i) => (
          <section key={layer.id} id={layer.id} aria-labelledby={`${layer.id}-title`} style={stratum(i + 1)} className="stratum scroll-mt-12 px-4 py-10 @3xl:px-6 @4xl:grid @4xl:grid-cols-[13rem_minmax(0,1fr)] @4xl:gap-10">
            <h2 id={`${layer.id}-title`} className="font-strata mb-6 text-3xl leading-none @4xl:sticky @4xl:top-20 @4xl:mb-0 @4xl:self-start" style={pressure(i + 1)}>{layer.title}</h2>
            <div className="space-y-11">
              {categories.filter((category) => category.layer === layer.id).map((category) => (
                <div key={category.id}>
                  <h3 className="font-strata text-xl leading-tight @3xl:text-[1.375rem]">{category.title}</h3>
                  <p className="mt-1 text-sm">{category.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                    {tools.filter((tool) => tool.category === category.id).map((tool) => (
                      <li key={tool.id}>
                        <Link href={`/explore/tools/${tool.id}`} prefetch={false} title={tool.what} className="flex min-h-9 items-center gap-2 rounded-md text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                          <Logo file={tool.logo} name={tool.name} size={26} />
                          {tool.status === "active" || tool.status === "historical" ? tool.name : <span>{tool.name} ({STATUS_LABELS[tool.status].toLowerCase()})</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </>
  );
}
