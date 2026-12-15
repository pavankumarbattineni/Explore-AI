"use client";

import { useState } from "react";

import { place } from "@/lib/explore/labs/parallelism";
import { stratum } from "../strata";
import { Choice, LabFrame, Readings, Slider, Toggle } from "./parts";

const MODELS = [
  { value: "1", label: "1B" },
  { value: "8", label: "8B" },
  { value: "70", label: "70B" },
] as const;
const PIECES = [1, 2, 4, 8];
const gb = (value: number) => (value >= 1000 ? `${(value / 1000).toFixed(2)} TB` : `${value < 10 ? value.toFixed(1) : Math.round(value)} GB`);

/** Sixteen GPUs, and three ways to divide the work among them. */
export function ParallelismLab() {
  const [model, setModel] = useState<(typeof MODELS)[number]["value"]>("8");
  const [slices, setSlices] = useState(0);
  const [sections, setSections] = useState(0);
  const [shared, setShared] = useState(false);
  const plan = { billions: Number(model), gpus: 16, memory: 80, slices: PIECES[slices], sections: PIECES[sections], shared };
  const { copies, perCopy, perGpu, state, fits, fewest } = place(plan);

  return (
    <LabFrame title="One model, sixteen GPUs of 80 GB" note="Counts weights, gradients and the optimiser, 16 bytes per parameter. What the layers pass on while computing comes on top, so real plans leave room.">
      <div className="grid gap-6 @2xl:grid-cols-[1.3fr_1fr]">
        <div className="grid grid-cols-4 gap-1.5" role="img" aria-label={copies ? `${copies} copies of the model, each on ${perCopy} GPUs.` : `One copy would need ${perCopy} GPUs, and there are only 16.`}>
          {Array.from({ length: 16 }, (_, gpu) => {
            const inCopy = gpu % perCopy;
            if (gpu >= copies * perCopy) return <div key={gpu} className="flex min-h-16 items-center justify-center rounded-md border border-dashed border-input text-xs text-muted-foreground">idle</div>;
            return (
              <div key={gpu} style={stratum(Math.floor(inCopy / plan.slices) + 1)} className="stratum flex min-h-16 flex-col justify-center rounded-md px-1 text-center text-xs leading-tight">
                <span className="font-semibold">Copy {Math.floor(gpu / perCopy) + 1}</span>
                {plan.sections > 1 && <span>section {Math.floor(inCopy / plan.slices) + 1}</span>}
                {plan.slices > 1 && <span>slice {(inCopy % plan.slices) + 1}</span>}
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          <Choice label="Parameters" value={model} options={MODELS} onChange={setModel} />
          <Slider label="Slices per layer (tensor)" value={slices} min={0} max={3} step={1} shown={`${plan.slices}`} onChange={setSlices} />
          <Slider label="Sections of layers (pipeline)" value={sections} min={0} max={3} step={1} shown={`${plan.sections}`} onChange={setSections} />
          <Toggle label="Copies share their memory (ZeRO, FSDP)" checked={shared} onChange={setShared} />
          <Readings items={[{ label: "Training state", value: gb(state) }, { label: "On each GPU", value: copies ? gb(perGpu) : "–" }, { label: "Copies", value: `${copies}` }]} />
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        <strong className="font-semibold">{!copies ? "Too many pieces for 16 GPUs. " : fits ? "It fits. " : "It doesn't fit. "}</strong>
        {copies > 0 && !fits && `${gb(state)} need at least ${fewest} GPUs of 80 GB. Cut the model, or let the copies share. `}
        {copies > 1 && `${copies} copies read different text, and average their gradients after every step${shared ? ". Because they share, they also fetch each other's weights all the time" : ""}. `}
        {plan.slices > 1 && "Slices talk to each other inside every single layer, so they belong in the same machine. "}
        {plan.sections > 1 && "Sections hand over only between layers, but the later ones have to wait at first. "}
      </p>
    </LabFrame>
  );
}
