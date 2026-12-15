"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { LabFrame } from "./parts";

interface Part {
  id: string;
  label: string;
  about: string;
  /** Its result is added to the vector instead of replacing it. */
  added?: boolean;
}

const BEFORE: Part[] = [
  { id: "in", label: "Token numbers", about: "The text, already cut into tokens. Here they are only labels." },
  { id: "embed", label: "Embedding table", about: "Each number becomes a vector. From here on, one vector per token travels through the whole stack." },
];
const BLOCK: Part[] = [
  { id: "norm1", label: "Normalise", about: "Brings every vector to a steady size, so that dozens of blocks in a row stay trainable." },
  { id: "attention", label: "Attention", added: true, about: "The only place where tokens exchange information. Each one takes a weighted mix from itself and those before it, and the result is added to its vector." },
  { id: "norm2", label: "Normalise again", about: "The same step, in front of the second half of the block." },
  { id: "ffn", label: "Feed-forward network", added: true, about: "Works on each token alone. It widens the vector, applies a simple curve and narrows it again. Most of the weights sit here. Its result is added too." },
];
const AFTER: Part[] = [
  { id: "final", label: "Final normalise", about: "One last time, after the top block." },
  { id: "out", label: "Scores for the next token", about: "The last vector is compared with every token in the vocabulary. Softmax turns the scores into probabilities." },
];
const PARTS = [...BEFORE, ...BLOCK, ...AFTER];

/** The stack, read from top to bottom. Press a part to hear what it does. */
export function TransformerFigure() {
  const [active, setActive] = useState("attention");
  const part = PARTS.find(({ id }) => id === active)!;
  const row = ({ id, label, added }: Part) => (
    <li key={id}>
      <button
        type="button"
        aria-pressed={id === active}
        onClick={() => setActive(id)}
        className={cn(
          "flex min-h-10 w-full items-center justify-between gap-3 rounded-md border border-l-[3px] border-border px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
          id === active ? "border-l-highlight bg-accent font-semibold" : "bg-background hover:bg-accent",
        )}
      >
        {label}
        {added && <span className="font-normal text-muted-foreground">adds its result</span>}
      </button>
    </li>
  );
  const list = "flex flex-col gap-1.5";
  return (
    <LabFrame title="One token's way through the stack">
      <div className="grid gap-6 @2xl:grid-cols-2">
        <ol className={list}>
          {BEFORE.map(row)}
          <li className="rounded-lg bg-[var(--depth-3)] p-2.5 text-[var(--depth-ink)]">
            <p className="mb-2 flex justify-between gap-3 px-0.5"><span className="font-semibold">One block</span><span>repeated dozens of times</span></p>
            <ol className={cn(list, "text-foreground")}>{BLOCK.map(row)}</ol>
          </li>
          {AFTER.map(row)}
        </ol>
        <div aria-live="polite" className="min-h-28 @2xl:self-center">
          <p className="text-[0.9375rem] font-semibold">{part.label}</p>
          <p className="mt-1.5 max-w-prose text-[0.9375rem] leading-relaxed">{part.about}</p>
        </div>
      </div>
    </LabFrame>
  );
}
