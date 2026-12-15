"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { dpo, step } from "@/lib/explore/labs/preference";
import { cn } from "@/lib/utils";
import { LabFrame, percent, Slider } from "./parts";

const RANGE = 4;
const clamp = (value: number) => Math.min(RANGE, Math.max(-RANGE, value));
const signed = (value: number) => {
  const text = Math.abs(value).toFixed(1);
  return text === "0.0" ? "0" : `${value > 0 ? "+" : "−"}${text}`;
};

function remark(chosen: number, rejected: number, preferred: number): string {
  if (chosen < 0 && rejected < chosen) return "Look: the right one is ahead, yet both answers became less likely than before. That is why you log both.";
  if (preferred < 0.5) return "The wrong answer is ahead, so the push is strong.";
  if (preferred > 0.9) return "The model already agrees, so this pair hardly pushes any more.";
  return "The chosen answer is level or ahead. The push fades as the gap grows.";
}

/** One pair of answers, moved apart step by step. */
export function PreferenceLab() {
  const [chosen, setChosen] = useState(0);
  const [rejected, setRejected] = useState(0.5);
  const [beta, setBeta] = useState(0.5);
  const { loss, preferred, push } = dpo(chosen, rejected, beta);

  return (
    <LabFrame title="Push one pair of answers apart" note="A single pair whose two answers move freely. In a real model they share weights, so pushing one also moves the other, and everything else.">
      <div className="relative mx-9 mt-9 mb-16 h-2 rounded-full bg-muted" aria-hidden="true">
        <span className="absolute -top-3.5 left-1/2 h-9 w-px bg-muted-foreground" />
        <span className="absolute top-10 left-1/2 w-max -translate-x-1/2 text-[0.8125rem] text-muted-foreground">as likely as before training</span>
        {[{ label: "Chosen", value: chosen, filled: true }, { label: "Rejected", value: rejected, filled: false }].map(({ label, value, filled }) => (
          <span key={label} className="absolute top-1/2 transition-[left] duration-200 motion-reduce:transition-none" style={{ left: `${((value + RANGE) / (2 * RANGE)) * 100}%` }}>
            <span className={cn("absolute size-5 -translate-1/2 rounded-full border-[3px] border-sage-text", filled ? "bg-sage-text" : "bg-card")} />
            <span className={cn("absolute -translate-x-1/2", filled ? "bottom-3.5 font-semibold" : "top-3.5")}>{label}</span>
          </span>
        ))}
      </div>
      <div className="grid gap-x-8 gap-y-2 @lg:grid-cols-2 @2xl:grid-cols-3">
        <Slider label="Chosen answer" value={chosen} min={-RANGE} max={RANGE} step={0.1} shown={signed(chosen)} onChange={setChosen} />
        <Slider label="Rejected answer" value={rejected} min={-RANGE} max={RANGE} step={0.1} shown={signed(rejected)} onChange={setRejected} />
        <Slider label="Strictness (β)" value={beta} min={0.1} max={2} step={0.1} shown={beta.toFixed(1)} onChange={setBeta} />
      </div>
      <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3">
        {[["Loss", loss.toFixed(2)], ["Prefers the chosen one", percent(preferred)], ["Push on this pair", push.toFixed(2)]].map(([term, value]) => (
          <div key={term}>
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="text-xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 min-h-10" aria-live="polite">{remark(chosen, rejected, preferred)}</p>
      <div className="mt-3 flex gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => {
            const [nextChosen, nextRejected] = step(chosen, rejected, beta);
            setChosen(clamp(nextChosen));
            setRejected(clamp(nextRejected));
          }}
        >
          Take a training step
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => { setChosen(0); setRejected(0.5); setBeta(0.5); }}>Reset</Button>
      </div>
    </LabFrame>
  );
}
