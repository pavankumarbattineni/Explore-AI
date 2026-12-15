"use client";

import { useTransition } from "react";
import { debounce, parseAsInteger, parseAsString, useQueryStates } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";
import { Button } from "@/components/ui";
import type { Subject } from "@/lib/explore/types";
import { FilterSelect } from "./filter-select";

const filters = {
  q: parseAsString.withDefault(""),
  subject: parseAsString.withDefault(""),
  year: parseAsString.withDefault(""),
  sort: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
};

/** The filters of the papers. They live in the address, and the server answers. */
export function PapersFilters({ subjects, years, summary }: { subjects: Subject[]; years: string[]; summary: string }) {
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useQueryStates(filters, { shallow: false, startTransition });
  const set = (change: Partial<Record<keyof typeof filters, string | null>>) => void setFilter({ ...change, page: null });
  return (
    <div role="search" className="flex flex-wrap items-center gap-2 px-4 pb-6 @3xl:px-6">
      <SearchInput label="Search title or author" value={filter.q} onChange={(q) => void setFilter({ q: q || null, page: null }, { limitUrlUpdates: debounce(250) })} className="w-full @xl:w-72" />
      <FilterSelect label="Subject" value={filter.subject} onChange={(subject) => set({ subject: subject || null })} options={subjects.map(({ id, title }) => ({ value: id, label: title }))} />
      <FilterSelect label="Year" value={filter.year} onChange={(year) => set({ year: year || null })} options={years.map((id) => ({ value: id, label: id }))} />
      <FilterSelect label="Order" any="Newest first" value={filter.sort} onChange={(sort) => set({ sort: sort || null })} options={[{ value: "oldest", label: "Oldest first" }]} />
      {(filter.q || filter.subject || filter.year || filter.sort) && <Button type="button" variant="ghost" onClick={() => void setFilter(null)}>Clear</Button>}
      <p className="text-sm text-muted-foreground @xl:ml-auto" role="status">{pending ? "Looking…" : summary}</p>
    </div>
  );
}
