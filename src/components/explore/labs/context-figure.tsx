"use client";

import { useState } from "react";

import { stratum } from "../strata";
import { LabFrame, Toggle } from "./parts";

const WINDOW = 200;
/** The full width of the bar, in thousands of tokens. */
const SCALE = 250;
const LIMIT = `${(WINDOW / SCALE) * 100}%`;
/** Thousands of tokens, before and after the move that shrinks them. */
const PARTS = [
  { label: "Instructions", full: 4, small: 4, depth: 8 },
  { label: "Tool descriptions", full: 18, small: 5, depth: 7, move: "Load only the tools this step needs" },
  { label: "Documents", full: 60, small: 8, depth: 6, move: "Fetch the passages, not whole files" },
  { label: "Conversation", full: 90, small: 12, depth: 5, move: "Summarise the old turns" },
  { label: "Tool results", full: 45, small: 3, depth: 4, move: "Keep long results in files" },
  { label: "Room for the answer", full: 16, small: 16, depth: 2 },
];
const MOVES = PARTS.flatMap(({ move }) => (move ? [move] : []));

/** An overfull window, and the moves that make it fit. */
export function ContextFigure() {
  const [moves, setMoves] = useState<string[]>([]);
  const parts = PARTS.map((part) => ({ ...part, size: part.move && moves.includes(part.move) ? part.small : part.full }));
  const over = parts.reduce((sum, { size }) => sum + size, 0) - WINDOW;
  return (
    <LabFrame title="Make it fit in 200,000 tokens" note="Plausible sizes for an agent that has been working for a while, not measurements of one product.">
      <div className="relative pt-6 pb-1" aria-hidden="true">
        <div className="flex h-16 overflow-hidden rounded-sm bg-muted">
          {parts.map(({ label, size, depth }) => (
            <span key={label} className="stratum shrink-0 transition-[width] duration-200 motion-reduce:transition-none" style={{ ...stratum(depth), width: `${(size / SCALE) * 100}%` }} />
          ))}
        </div>
        <span className="absolute top-5 bottom-0 w-0.5 bg-highlight" style={{ left: LIMIT }} />
        <span className="absolute top-0 w-max -translate-x-1/2 text-[0.8125rem]" style={{ left: LIMIT }}>200K limit</span>
      </div>
      <div className="mt-4 grid gap-x-10 gap-y-5 @2xl:grid-cols-2">
        <ul className="grid content-start gap-1.5">
          {parts.map(({ label, size, depth }) => (
            <li key={label} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-3.5 rounded-[3px] border border-border" style={{ background: `var(--depth-${depth})` }} />
              <span className="flex-1">{label}</span>
              <span className="tabular-nums">{size}K</span>
            </li>
          ))}
        </ul>
        <div>
          <p className="mb-2 font-semibold" aria-live="polite">
            {over > 0 ? `${over}K tokens too many. Something has to go.` : `It fits, with ${-over}K to spare.`}
          </p>
          {MOVES.map((move) => (
            <Toggle
              key={move}
              label={move}
              checked={moves.includes(move)}
              onChange={(on) => setMoves((list) => (on ? [...list, move] : list.filter((item) => item !== move)))}
            />
          ))}
        </div>
      </div>
    </LabFrame>
  );
}
