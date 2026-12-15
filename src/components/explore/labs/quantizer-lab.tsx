"use client";

import { useMemo, useState } from "react";

import { bitsPerWeight, quantize, relativeError, weights } from "@/lib/explore/labs/quantizer";
import { cn } from "@/lib/utils";
import { BAR, Choice, LabFrame, percent, Readings, Slider } from "./parts";

const GROUPS = [
  { value: "all", label: "One for all 512" },
  { value: "small", label: "One per 32" },
] as const;
const BINS = 61;

/** How many values fall in each of the bins between -1.2 and 1.2. */
function histogram(values: number[]): number[] {
  const bins = Array<number>(BINS).fill(0);
  for (const value of values) {
    const bin = Math.round(((value + 1.2) / 2.4) * (BINS - 1));
    if (bin >= 0 && bin < BINS) bins[bin]++;
  }
  return bins;
}

function Bars({ label, values }: { label: string; values: number[] }) {
  const bins = histogram(values);
  const most = Math.max(...bins);
  return (
    <div>
      <p className="mb-1">{label}</p>
      <div aria-hidden="true" className="flex h-24 items-end gap-px border-b border-border">
        {bins.map((count, i) => <span key={i} className={cn("flex-1", BAR)} style={{ height: `${(count / most) * 100}%` }} />)}
      </div>
      <div aria-hidden="true" className="flex justify-between text-[0.8125rem] text-muted-foreground"><span>−1.2</span><span>0</span><span>1.2</span></div>
    </div>
  );
}

/** Round the weights to fewer and fewer steps. */
export function QuantizerLab() {
  const [bits, setBits] = useState(4);
  const [grouping, setGrouping] = useState<"all" | "small">("all");
  const [outlier, setOutlier] = useState(1);
  const group = grouping === "all" ? 512 : 32;
  const original = useMemo(() => weights(outlier), [outlier]);
  const rounded = quantize(original, bits, group);
  const error = relativeError(original, rounded);

  return (
    <LabFrame title="Fewer bits, coarser steps" note="512 invented weights with a typical bell shape. Values beyond ±1.2 lie outside the picture. Good methods choose the steps more cleverly than this one.">
      <div className="grid gap-6 @2xl:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Bars label="Before: 16 bits" values={original} />
          <Bars label={`After: ${bits} bits, ${2 ** bits} steps`} values={rounded} />
        </div>
        <div className="flex flex-col gap-3">
          <Slider label="Bits per weight" value={bits} min={2} max={8} step={1} shown={`${bits}`} onChange={setBits} />
          <Slider label="One weight is an outlier" value={outlier} min={1} max={20} step={1} shown={outlier === 1 ? "no" : `${outlier}`} onChange={setOutlier} />
          <Choice label="Scale" value={grouping} options={GROUPS} onChange={setGrouping} />
          <Readings items={[{ label: "Rounding error", value: percent(error) }, { label: "7B model", value: `${((7 * bitsPerWeight(bits, group)) / 8).toFixed(1)} GB` }, { label: "At 16 bits", value: "14 GB" }]} />
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {outlier > 3 && grouping === "all"
          ? "A single large weight stretches the steps for all the others. Give every 32 weights a scale of their own, and the damage stays in one group."
          : outlier > 3
            ? "The outlier now spoils only its own group of 32."
            : "Each bit fewer roughly doubles the error. Now turn one weight into an outlier."}
      </p>
    </LabFrame>
  );
}
