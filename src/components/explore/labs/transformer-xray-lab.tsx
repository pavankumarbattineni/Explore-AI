"use client";

import { useState } from "react";

import { GPT_MODELS, parameterCount, stages, type Stage } from "@/lib/explore/labs/transformer-xray";
import { cn } from "@/lib/utils";
import { BAR, Choice, inWords, LabFrame, percent, Readings, Slider } from "./parts";

/** One text on its way through the network: the shapes and the weights. */
export function TransformerXrayLab() {
  const [model, setModel] = useState("gpt2");
  const [tokens, setTokens] = useState(6);
  const [open, setOpen] = useState<Stage["id"]>("attention");
  const { shape, label } = GPT_MODELS.find(({ value }) => value === model)!;
  const list = stages(shape, tokens);
  const total = parameterCount(shape);
  const active = list.find(({ id }) => id === open)!;

  return (
    <LabFrame title="One text on its way through the network" note="The GPT-2 design, whose numbers are public. Newer models change details, such as how the position gets in, but the path is the same.">
      <div className="grid gap-x-8 gap-y-3 @xl:grid-cols-2">
        <Choice label="Model" value={model} options={GPT_MODELS} onChange={setModel} />
        <Slider label="Length of the text" value={tokens} min={1} max={1000} step={1} shown={`${tokens} ${tokens === 1 ? "token" : "tokens"}`} onChange={setTokens} />
      </div>
      <div className="mt-5 grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <div role="group" aria-label="Stages, first on top" className="flex flex-col gap-1">
          {list.map((stage) => (
            <button
              key={stage.id}
              type="button"
              aria-pressed={stage.id === open}
              onClick={() => setOpen(stage.id)}
              className="rounded-md border-l-[3px] border-transparent bg-muted px-3 py-2 text-left outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring aria-pressed:border-highlight aria-pressed:bg-accent"
            >
              <span className="flex flex-wrap justify-between gap-x-4"><span className={cn(stage.id === open && "font-semibold")}>{stage.name}</span><span className="tabular-nums">{stage.out}</span></span>
              <span aria-hidden="true" className={cn("mt-1.5 block h-1.5 rounded-r-sm", BAR)} style={{ width: `${(stage.parameters / total) * 100}%` }} />
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <div aria-live="polite" className="min-h-28">
            <p className="font-semibold">{active.name}</p>
            <p className="mt-1">{active.about}</p>
          </div>
          <Readings items={[{ label: "Weights here", value: inWords(active.parameters) }, { label: "Share", value: active.parameters === 0 ? "0%" : percent(active.parameters / total) }, { label: `All of ${label}`, value: inWords(total) }]} />
        </div>
      </div>
      <p className="mt-4">Right: the size of the table that leaves each stage. Bar: its share of the weights. Make the text longer, and the tables grow while the weights stay the same.</p>
    </LabFrame>
  );
}
