"use client";

import { useMemo, useState } from "react";

import { idealChange, loraWeights, lowRank, missing, SIZE, type Matrix } from "@/lib/explore/labs/lora";
import { Choice, inWords, LabFrame, percent, Readings, Slider } from "./parts";

const WIDTHS = [
  { value: "1024", label: "1,024" },
  { value: "4096", label: "4,096" },
  { value: "8192", label: "8,192" },
] as const;

function Heat({ label, matrix }: { label: string; matrix: Matrix }) {
  return (
    <figure className="w-full max-w-56">
      <figcaption className="mb-2">{label}</figcaption>
      <div aria-hidden="true" className="grid" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
        {matrix.flatMap((row, r) =>
          row.map((value, c) => (
            <span key={`${r}-${c}`} className="aspect-square" style={{ background: `color-mix(in srgb, ${value > 0 ? "var(--depth-6)" : "#c9492c"} ${Math.min(Math.round(Math.abs(value) * 75), 100)}%, #f3f1ea)` }} />
          )),
        )}
      </div>
    </figure>
  );
}

/** How much of a change fits through two thin matrices? */
export function LoraLab() {
  const [rank, setRank] = useState(1);
  const [width, setWidth] = useState<(typeof WIDTHS)[number]["value"]>("4096");
  const target = useMemo(() => idealChange(), []);
  const fit = useMemo(() => lowRank(target, rank), [target, rank]);
  const d = Number(width);

  return (
    <LabFrame title="Two thin matrices instead of one big one" note="The change on the left is invented: three patterns and some noise. How simple real changes are depends on the task. The fit is the best possible one; training only comes close to it.">
      <div className="grid gap-6 @2xl:grid-cols-[1.5fr_1fr]">
        <div className="grid grid-cols-2 gap-4">
          <Heat label="The change we want" matrix={target} />
          <Heat label={`What rank ${rank} can do`} matrix={fit} />
        </div>
        <div className="flex flex-col gap-3">
          <Slider label="Rank" value={rank} min={1} max={8} step={1} shown={`${rank}`} onChange={setRank} />
          <Choice label="Width of a real layer" value={width} options={WIDTHS} onChange={setWidth} />
          <Readings
            items={[
              { label: "Still missing", value: percent(missing(target, fit)) },
              { label: "Weights to train", value: loraWeights(d, rank).toLocaleString("en-GB") },
              { label: `Of ${inWords(d * d)}`, value: `${((100 * loraWeights(d, rank)) / d ** 2).toFixed(2)}%` },
            ]}
          />
        </div>
      </div>
      <p className="mt-4" aria-live="polite">{rank < 3 ? "One rank carries one pattern. There are three in this change." : "All three patterns are there. Every further rank now only copies noise."}</p>
    </LabFrame>
  );
}
