"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { traceFor, type TraceSettings } from "@/lib/explore/labs/agent-trace";
import { cn } from "@/lib/utils";
import { LabFrame, Slider, Toggle } from "./parts";

const KINDS = { thinks: "Thinks", calls: "Calls a tool", sees: "Sees", checks: "Checks", stops: "Stops" };

/** One task, replayed step by step. */
export function AgentLoopLab() {
  const [settings, setSettings] = useState<TraceSettings>({ misleading: true, verify: false, budget: 8 });
  const [shown, setShown] = useState(1);
  const { steps, stop, correct } = traceFor(settings);
  const done = shown >= steps.length;
  const change = (patch: Partial<TraceSettings>) => {
    setSettings((now) => ({ ...now, ...patch }));
    setShown(1);
  };

  const verdict = () => {
    if (!done) return "Think, call a tool, look at the result, and again, until there is a reason to stop.";
    if (stop === "budget") return "It stopped because the budget ran out. A good agent then says openly what is missing.";
    if (stop === "checked") return "It stopped because the check succeeded. That is the best reason to stop.";
    if (correct) return "It stopped because it thought it was finished. This time that was right, but nobody checked.";
    return "It stopped because it thought it was finished. The answer is wrong, and nothing points that out. Switch the check on.";
  };

  return (
    <LabFrame title="How does an agent decide to stop?" note="A run written by hand to show the pattern, not the output of a live model. The right answer: 23 people at 14 euros, so 322 euros.">
      <p className="rounded-md bg-muted px-3 py-2.5 text-[0.9375rem]">What will the museum tickets cost for our group?</p>
      <div className="mt-4 grid gap-6 @2xl:grid-cols-[1.5fr_1fr]">
        <ol className="flex flex-col gap-1.5 @2xl:min-h-80" aria-live="polite">
          {steps.slice(0, shown).map(({ kind, text }, i) => (
            <li key={i} className={cn("grid grid-cols-[6rem_1fr] gap-2 border-l-[3px] py-1 pl-3", kind === "stops" ? "border-highlight" : kind === "checks" ? "border-[var(--sage-text)]" : "border-border")}>
              <span className="text-muted-foreground">{KINDS[kind]}</span>
              <span className={cn("min-w-0 break-words", kind === "calls" && "font-mono text-[0.8125rem]")}>{text}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-2">
          <Toggle label="The first search finds an old page" checked={settings.misleading} onChange={(misleading) => change({ misleading })} />
          <Toggle label="Check before answering" checked={settings.verify} onChange={(verify) => change({ verify })} />
          <Slider label="Tool calls allowed" value={settings.budget} min={1} max={8} step={1} shown={`${settings.budget}`} onChange={(budget) => change({ budget })} />
          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="button" size="sm" disabled={done} onClick={() => setShown((count) => count + 1)}>Next step</Button>
            <Button type="button" size="sm" variant="outline" disabled={done} onClick={() => setShown(steps.length)}>To the end</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setShown(1)}>Start again</Button>
          </div>
        </div>
      </div>
      <p className="mt-4">{verdict()}</p>
    </LabFrame>
  );
}
