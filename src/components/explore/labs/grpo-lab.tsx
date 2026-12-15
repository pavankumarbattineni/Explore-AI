"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { groupAdvantages, mixedChance } from "@/lib/explore/labs/grpo";
import { cn } from "@/lib/utils";
import { BAR, LabFrame, percent, Readings, signed } from "./parts";

const only = (right: number) => Array.from({ length: 8 }, (_, i) => i < right);

/** Eight attempts at one task grade each other. */
export function GrpoLab() {
  const [right, setRight] = useState(() => only(2));
  const { mean, spread, advantages } = groupAdvantages(right.map(Number));
  const count = right.filter(Boolean).length;

  return (
    <LabFrame title="Eight attempts at the same task" note="Right counts 1, wrong counts 0. The bar is the push each attempt gets: to the right it becomes more likely, to the left less likely.">
      <div className="grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <ul className="flex flex-col gap-1">
          {right.map((ok, i) => (
            <li key={i} className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={ok}
                onClick={() => setRight((list) => list.map((value, j) => (j === i ? !value : value)))}
                className={cn("min-h-9 w-24 shrink-0 rounded-md border px-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring", ok ? "border-transparent bg-primary font-medium text-primary-foreground" : "border-input hover:bg-accent")}
              >
                {ok ? "Right" : "Wrong"}
              </button>
              <span aria-hidden="true" className="grid h-5 flex-1 grid-cols-2">
                <span className="flex justify-end border-r border-border">{advantages[i] < 0 && <span className="h-full rounded-l-sm bg-highlight" style={{ width: `${(-advantages[i] / 2.7) * 100}%` }} />}</span>
                <span>{advantages[i] > 0 && <span className={cn("block h-full rounded-r-sm", BAR)} style={{ width: `${(advantages[i] / 2.7) * 100}%` }} />}</span>
              </span>
              <span className="w-12 text-right tabular-nums">{signed(advantages[i])}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <Readings items={[{ label: "Average", value: mean.toFixed(2) }, { label: "Spread", value: spread.toFixed(2) }]} />
          <div className="flex flex-wrap gap-1.5">
            {[0, 1, 4, 7, 8].map((n) => <Button key={n} type="button" size="sm" variant="outline" onClick={() => setRight(only(n))}>{n === 0 ? "All wrong" : n === 8 ? "All right" : `${n} right`}</Button>)}
          </div>
          <p>
            If the model solves this task {percent(count / 8)} of the time, a new group of eight is mixed with a chance of {percent(mixedChance(count / 8, 8))}.
          </p>
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {spread === 0
          ? `All ${count ? "right" : "wrong"}: there is nothing to compare, and the model learns nothing from this task.`
          : count === 4
            ? "Half and half: everyone gets the same push, in one direction or the other."
            : "The rarer result in the group gets the stronger push."}
      </p>
    </LabFrame>
  );
}
