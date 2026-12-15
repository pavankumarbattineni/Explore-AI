"use client";

import { useTransition } from "react";
import { debounce, parseAsString, useQueryState } from "nuqs";

import { SearchInput } from "@/components/shared/search-input";

/** The search field of the comparison; the server lists the matches. */
export function ComparePicker({ label }: { label: string }) {
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useQueryState("q", parseAsString.withDefault("").withOptions({ shallow: false, startTransition }));
  return (
    <div role="search" className="flex flex-wrap items-center gap-3">
      <SearchInput label={label} value={q} onChange={(text) => void setQ(text || null, { limitUrlUpdates: debounce(250) })} className="w-full @xl:w-96" />
      <p role="status" className="text-sm text-muted-foreground">{pending ? "Looking…" : ""}</p>
    </div>
  );
}
