"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { LabFrame } from "./parts";

type Actor = "Model" | "Tool" | "You";
const RUN: { actor: Actor; text: string }[] = [
  { actor: "You", text: "Book a table for two at Lina's tomorrow around 7." },
  { actor: "Model", text: "I need to know whether you are free. Call the calendar." },
  { actor: "Tool", text: "Calendar: free from 18:30 to 22:00." },
  { actor: "Model", text: "Good. Look for a table at 19:00." },
  { actor: "Tool", text: "Booking site: 19:00 is full. 19:30 and 20:15 are open." },
  { actor: "Model", text: "19:30 is closest. A booking commits you, so I ask first." },
  { actor: "You", text: "Approved." },
  { actor: "Tool", text: "Booking site: confirmed, table for two at 19:30." },
  { actor: "Model", text: "Done: Lina's, tomorrow at 19:30, two people. The goal is met, so I stop." },
];
const STYLE: Record<Actor, string> = {
  Model: "bg-[var(--depth-3)] text-[var(--depth-ink)]",
  Tool: "bg-muted",
  You: "border border-border",
};

/** Step through one run of the loop. */
export function AgentFigure() {
  const [at, setAt] = useState(2);
  const done = at === RUN.length - 1;
  return (
    <LabFrame title="Walk through one run">
      <ol className="flex flex-col" aria-live="polite">
        {RUN.slice(0, at + 1).map(({ actor, text }, i) => (
          <li key={i} className="grid grid-cols-[4rem_1fr] gap-3 py-1.5">
            <span className={cn("flex items-center border-l-[3px] pl-2.5", i === at ? "border-highlight font-semibold" : "border-border text-muted-foreground")}>{actor}</span>
            <span className={cn("rounded-md px-3 py-1.5", STYLE[actor])}>{text}</span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center gap-3">
        <Button type="button" size="sm" onClick={() => setAt(done ? 0 : at + 1)}>{done ? "Start again" : "Next step"}</Button>
        <span className="text-muted-foreground tabular-nums">{at + 1} of {RUN.length}</span>
      </div>
    </LabFrame>
  );
}
