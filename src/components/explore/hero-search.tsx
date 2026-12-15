"use client";

import { Search } from "lucide-react";

import { openExploreSearch } from "./explore-search";

const EXAMPLES = ["temperature", "Claude", "LangChain", "KV cache"];

/** The large search field on the home page: it opens the search dialog. */
export function HeroSearch() {
  return (
    <div>
      <button
        type="button"
        onClick={() => openExploreSearch()}
        className="flex h-14 w-full max-w-lg items-center gap-3 rounded-lg border border-input bg-card px-4 text-left text-[0.9375rem] text-muted-foreground hover:border-sage-text focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Search className="size-5" aria-hidden="true" />
        What do you want to know?
      </button>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        Try
        {EXAMPLES.map((text) => (
          <button
            key={text}
            type="button"
            onClick={() => openExploreSearch(text)}
            className="min-h-7 rounded-sm text-foreground underline decoration-sage-text/50 underline-offset-[3px] hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {text}
          </button>
        ))}
      </p>
    </div>
  );
}
