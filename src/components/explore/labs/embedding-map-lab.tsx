"use client";

import { useState } from "react";

import { analogy, flatten, layout, nearest, WORDS } from "@/lib/explore/labs/word-map";
import { cn } from "@/lib/utils";
import { BAR, Choice, LabFrame, percent, signed } from "./parts";

const SUMS = [
  { value: "none", label: "Pick a word" },
  { value: "king,man,woman", label: "king − man + woman" },
  { value: "Paris,France,Italy", label: "Paris − France + Italy" },
  { value: "sushi,Japan,Italy", label: "sushi − Japan + Italy" },
] as const;
type Sum = (typeof SUMS)[number]["value"];

const { place, kept } = flatten();
const SPOTS = layout(place);

/** Words as directions: neighbours, and sums with meanings. */
export function EmbeddingMapLab() {
  const [word, setWord] = useState("king");
  const [sum, setSum] = useState<Sum>("none");
  const terms = sum === "none" ? null : sum.split(",");
  const vector = terms ? analogy(terms[0], terms[1], terms[2]) : WORDS[word];
  const near = nearest(vector, terms ?? [word]).slice(0, 5);

  return (
    <LabFrame title="What does closeness mean?" note={`22 words with 14 invented numbers each, built so that the sums work. Real tables have hundreds of numbers per word, learned from text, and such sums often fail there. The flat map keeps ${percent(kept)} of the differences, and words are nudged apart so that you can read them, so trust the list more than the picture.`}>
      <Choice label="Show" value={sum} options={SUMS} onChange={setSum} />
      <div className="mt-5 grid gap-6 @2xl:grid-cols-[1.5fr_1fr]">
        <div className="relative aspect-[4/3] w-full rounded-md bg-muted" role="group" aria-label="Map of words">
          {SPOTS.map(({ word: name, left, top }) => {
            const on = terms ? terms.includes(name) : name === word;
            const found = near[0].word === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                onClick={() => { setWord(name); setSum("none"); }}
                style={{ left: `${left}%`, top: `${top}%` }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded px-1.5 py-0.5 text-[0.8125rem] outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
                  on && "z-10 bg-primary font-semibold text-primary-foreground hover:bg-primary",
                  found && "z-10 bg-card font-semibold ring-2 ring-highlight",
                )}
              >
                {name}
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          <p className="mb-2">{terms ? `${terms[0]} − ${terms[1]} + ${terms[2]} is closest to` : `Closest to “${word}”`}</p>
          <ol className="flex flex-col gap-1.5">
            {near.map(({ word: name, like }) => (
              <li key={name} className="flex items-center gap-2">
                <span className="w-16">{name}</span>
                <span className="w-10 text-right tabular-nums">{signed(like)}</span>
                <span className="flex-1"><span aria-hidden="true" className={cn("block h-3 rounded-r-sm transition-[width] duration-200", BAR)} style={{ width: `${Math.max(like, 0) * 100}%` }} /></span>
              </li>
            ))}
          </ol>
          <p className="mt-4">
            {terms ? `Take the direction of “${terms[1]}” away, add “${terms[2]}”, and look for the nearest word.` : "1 means the same direction, 0 unrelated. Pick other words, or try a sum."}
          </p>
        </div>
      </div>
    </LabFrame>
  );
}
