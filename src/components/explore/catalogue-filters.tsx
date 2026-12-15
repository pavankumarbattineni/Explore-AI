"use client";

import { useTransition } from "react";
import { debounce, parseAsInteger, parseAsString, useQueryStates } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui";
import { ACCESS_LABELS } from "@/lib/explore/format";
import { FilterSelect } from "./filter-select";

const filters = {
  q: parseAsString.withDefault(""),
  domain: parseAsString.withDefault(""),
  access: parseAsString.withDefault(""),
  year: parseAsString.withDefault(""),
  sort: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};
const SORTS = [
  { value: "oldest", label: "Oldest first" },
  { value: "params", label: "Most parameters" },
  { value: "compute", label: "Most training compute" },
  { value: "citations", label: "Most cited" },
  { value: "name", label: "By name" },
];

interface CatalogueFiltersProps {
  domains: string[];
  years: string[];
  /** How many models match, in words. */
  summary: string;
}

/** The filters of the full list. They live in the address, and the server answers. */
export function CatalogueFilters({ domains, years, summary }: CatalogueFiltersProps) {
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useQueryStates(filters, { shallow: false, startTransition });
  const set = (change: Partial<Record<keyof typeof filters, string | null>>) => void setFilter({ ...change, page: null });
  const active = Boolean(filter.q || filter.domain || filter.access || filter.year || filter.sort);

  return (
    <div role="search" className="flex flex-wrap items-center gap-2 px-4 pb-6 @3xl:px-6">
      <SearchInput
        label="Search all models"
        value={filter.q}
        onChange={(q) => void setFilter({ q: q || null, page: null }, { limitUrlUpdates: debounce(250) })}
        className="w-full @xl:w-72"
      />
      <FilterSelect label="Field" value={filter.domain} onChange={(domain) => set({ domain: domain || null })} options={domains.map((id) => ({ value: id, label: id }))} />
      <FilterSelect label="Access" value={filter.access} onChange={(access) => set({ access: access || null })} options={Object.entries(ACCESS_LABELS).map(([value, label]) => ({ value, label }))} />
      <FilterSelect label="Year" value={filter.year} onChange={(year) => set({ year: year || null })} options={years.map((id) => ({ value: id, label: id }))} />
      <FilterSelect label="Order" any="Newest first" value={filter.sort} onChange={(sort) => set({ sort: sort || null })} options={SORTS} />
      {active && <Button type="button" variant="ghost" onClick={() => void setFilter(null)}>Clear</Button>}
      <p className="text-sm text-muted-foreground @xl:ml-auto" role="status">{pending ? "Looking…" : summary}</p>
    </div>
  );
}
