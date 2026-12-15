"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { BAR, LabFrame } from "./parts";

/** Hand-made rows: likeness in use, not real weights. */
const ROWS = [
  { word: "cup", row: [0.9, 0.8, -0.2, -0.6, 0.1, 0.3] },
  { word: "mug", row: [0.8, 0.9, -0.3, -0.5, 0.2, 0.2] },
  { word: "table", row: [0.7, 0.1, -0.1, -0.7, -0.5, 0.6] },
  { word: "Tuesday", row: [-0.6, -0.2, 0.9, 0.3, 0.1, -0.4] },
  { word: "Friday", row: [-0.5, -0.1, 0.9, 0.2, 0.3, -0.5] },
  { word: "fell", row: [-0.2, -0.5, -0.1, 0.9, -0.6, 0.1] },
];
const dot = (a: number[], b: number[]) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const cosine = (a: number[], b: number[]) => dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));
const HEAD = "text-left py-1 font-normal text-muted-foreground";

export function EmbeddingFigure() {
  const [word, setWord] = useState("cup");
  const picked = ROWS.find((item) => item.word === word)!.row;
  return (
    <LabFrame title="Look up a row, then compare it" note="Six invented numbers per token, to show the idea. Likeness is the cosine of the angle between two rows: 1 is the same direction, 0 unrelated, below 0 opposed.">
      <div className="overflow-x-auto p-0.5">
        <table className="min-w-[33rem] text-sm">
          <thead>
            <tr>
              <th className={HEAD}>Token</th>
              <th colSpan={6} className={HEAD}>Its row in the table</th>
              <th className={cn(HEAD, "pl-4")}>Likeness to “{word}”</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((item) => {
              const like = cosine(picked, item.row);
              return (
                <tr key={item.word}>
                  <td className="py-0.5 pr-3">
                    <button
                      type="button"
                      aria-pressed={item.word === word}
                      onClick={() => setWord(item.word)}
                      className={cn(
                        "min-h-9 w-24 rounded-md border-l-[3px] bg-muted px-2.5 text-left outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
                        item.word === word ? "border-highlight bg-accent font-semibold" : "border-transparent",
                      )}
                    >
                      {item.word}
                    </button>
                  </td>
                  {item.row.map((value, i) => (
                    <td key={i} className="p-px text-[0.8125rem] tabular-nums">
                      <span
                        className="flex h-9 min-w-11 items-center justify-center text-[var(--depth-ink)]"
                        style={{ background: `color-mix(in srgb, var(--depth-4) ${Math.round((value + 1) * 50)}%, #f3f1ea)` }}
                      >
                        {value.toFixed(1).replace("-", "−")}
                      </span>
                    </td>
                  ))}
                  <td className="w-2/5 py-0 pr-0 pl-4">
                    <span className="flex items-center gap-2">
                      <span className="w-10 text-right tabular-nums">{like.toFixed(2).replace("-", "−")}</span>
                      <span aria-hidden="true" className={cn("h-3 rounded-r-sm transition-[width] duration-200", BAR)} style={{ width: `${Math.max(like, 0) * 60}%` }} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </LabFrame>
  );
}
