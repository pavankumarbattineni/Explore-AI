"use client";

import { useId, useState } from "react";

import { encode, learnMerges, TRAINING_TEXT, WORD_START } from "@/lib/explore/labs/tokenizer";
import { LabFrame, Slider } from "./parts";

const MERGES = learnMerges(TRAINING_TEXT, 200);

/** Type text and watch pairs of letters fuse into tokens. */
export function TokenizerLab() {
  const inputId = useId();
  const [text, setText] = useState("the strawberry is unbelievable");
  const [count, setCount] = useState(Math.min(40, MERGES.length));
  const pieces = encode(text, MERGES.slice(0, count));
  const letters = [...text.replace(/\s+/g, "")].length;

  return (
    <LabFrame
      title="Build a tokenizer, one merge at a time"
      note={`Trained in your browser on seven lines of text, with letters instead of bytes. ${WORD_START} marks the start of a word. A real tokenizer learns tens of thousands of merges from gigabytes.`}
    >
      <label htmlFor={inputId} className="mb-1.5 block">Your text</label>
      <input
        id={inputId}
        value={text}
        maxLength={160}
        onChange={(event) => setText(event.target.value)}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-[0.9375rem] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <ul aria-label="Tokens" className="my-4 flex min-h-20 flex-wrap content-start gap-1">
        {pieces.map((piece, i) => (
          <li key={i} className="rounded-sm px-2 py-1 font-mono text-[0.9375rem] text-[var(--depth-ink)]" style={{ background: `var(--depth-${i % 2 ? 3 : 2})` }}>
            {piece}
          </li>
        ))}
        {pieces.length === 0 && <li className="text-muted-foreground">Type something to cut it up.</li>}
      </ul>
      <Slider label="Merges learned" value={count} min={0} max={MERGES.length} step={1} shown={`${count} of ${MERGES.length}`} onChange={setCount} />
      <p className="mt-2" aria-live="polite">
        {letters} {letters === 1 ? "letter" : "letters"} in {pieces.length} {pieces.length === 1 ? "token" : "tokens"}.{" "}
        {count > 0 ? (
          <>Last merge: <Piece text={MERGES[count - 1][0]} /> and <Piece text={MERGES[count - 1][1]} />.</>
        ) : (
          "No merges yet, so every letter stands alone."
        )}
      </p>
    </LabFrame>
  );
}

const Piece = ({ text }: { text: string }) => <span className="rounded-sm bg-muted px-1.5 py-0.5 font-mono">{text}</span>;
