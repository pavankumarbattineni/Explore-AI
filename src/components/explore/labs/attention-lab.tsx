"use client";

import { useState } from "react";

import { attend, HEADS, SENTENCES } from "@/lib/explore/labs/attention";
import { cn } from "@/lib/utils";
import { BAR, Choice, LabFrame, percent, Toggle } from "./parts";

/** Pick a word and see which words it listens to. */
export function AttentionLab() {
  const [sentenceId, setSentenceId] = useState(SENTENCES[0].id);
  const [headId, setHeadId] = useState(HEADS[0].id);
  const [masked, setMasked] = useState(true);
  const [scaled, setScaled] = useState(true);
  const sentence = SENTENCES.find(({ id }) => id === sentenceId)!;
  const head = HEADS.find(({ id }) => id === headId)!;
  const [focus, setFocus] = useState(sentence.focus);

  const shares = attend(sentence.states, head, { masked, scaled }).weights[focus];
  const best = shares.indexOf(Math.max(...shares));

  return (
    <LabFrame
      title="Pick a word. Who does it listen to?"
      note="A toy with four hand-made features, so you can follow it. The arithmetic is the real formula; a trained model has thousands of features and nobody labels its heads."
    >
      <div className="overflow-x-auto p-0.5">
        <div className="grid min-w-fit items-end gap-1 @xl:gap-1.5" style={{ gridTemplateColumns: `repeat(${sentence.tokens.length}, minmax(min-content, 1fr))` }}>
          {sentence.tokens.map((token, i) => {
            const hidden = masked && i > focus;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={i === focus}
                aria-label={`${token}, receives ${hidden ? "nothing because it comes later" : percent(shares[i])}`}
                onClick={() => setFocus(i)}
                className="group flex flex-col rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex h-32 w-full flex-col justify-end" aria-hidden="true">
                  <span className={cn("pb-1 text-center tabular-nums", hidden ? "text-[0.8125rem] text-muted-foreground" : "font-medium")}>
                    {hidden ? "later" : percent(shares[i])}
                  </span>
                  <span className={cn("w-full rounded-t-sm transition-[height] duration-200", BAR)} style={{ height: `${shares[i] * 78}%`, minHeight: hidden ? 0 : 2 }} />
                </span>
                <span
                  className={cn(
                    "w-full rounded-b-md border-t-2 px-0.5 py-2 text-center text-[0.8125rem] @lg:text-[0.9375rem]",
                    i === focus ? "border-highlight bg-accent font-semibold" : "border-border bg-muted group-hover:bg-accent",
                    hidden && "text-muted-foreground",
                  )}
                >
                  {token}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-3 min-h-10" aria-live="polite">
        “{sentence.tokens[focus]}” gives {percent(shares[best])} of its attention to{" "}
        {best === focus ? "itself" : `“${sentence.tokens[best]}”`}. {head.about}
      </p>
      <div className="mt-4 grid gap-4 @lg:grid-cols-2">
        <Choice
          label="Sentence"
          value={sentenceId}
          options={SENTENCES.map(({ id, tokens }) => ({ value: id, label: tokens.join(" ") }))}
          onChange={(id) => {
            setSentenceId(id);
            setFocus(SENTENCES.find((item) => item.id === id)!.focus);
          }}
        />
        <Choice label="Head" value={headId} options={HEADS.map(({ id, label }) => ({ value: id, label }))} onChange={setHeadId} />
        <Toggle label="Hide later words (causal mask)" checked={masked} onChange={setMasked} />
        <Toggle label="Divide by √d (scaling)" checked={scaled} onChange={setScaled} />
      </div>
    </LabFrame>
  );
}
