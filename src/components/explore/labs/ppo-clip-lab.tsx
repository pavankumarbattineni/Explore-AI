"use client";

import { useState } from "react";

import { clipped } from "@/lib/explore/labs/ppo";
import { Chart, linePath, Marker } from "./chart";
import { Choice, LabFrame, Readings, signed, Slider } from "./parts";

const ACTIONS = [
  { value: "good", label: "Better than expected" },
  { value: "bad", label: "Worse than expected" },
] as const;

/** The objective goes flat where the policy has moved far enough. */
export function PpoClipLab() {
  const [action, setAction] = useState<"good" | "bad">("good");
  const [ratio, setRatio] = useState(1.5);
  const [epsilon, setEpsilon] = useState(0.2);
  const advantage = action === "good" ? 1 : -1;
  const now = clipped(ratio, advantage, epsilon);
  const range = action === "good" ? ([0, 2] as const) : ([-2, 0] as const);
  const line = (free: boolean) => Array.from({ length: 101 }, (_, i) => i / 50).map((r) => [r, free ? clipped(r, advantage, epsilon).free : clipped(r, advantage, epsilon).value] as const);

  return (
    <LabFrame title="Where does the pull stop?" note="One action with an advantage of +1 or −1. A ratio of 1 means the new model is exactly as likely to do it as the old one.">
      <Choice label="The action turned out" value={action} options={ACTIONS} onChange={setAction} />
      <div className="mt-5 grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <Chart label={`PPO's objective against the ratio. At ${ratio.toFixed(2)} it is ${signed(now.value)} and its slope is ${now.slope}.`} x={[0, 2]} y={range} xTitle="Ratio, new to old" xTicks={[0, 0.5, 1, 1.5, 2].map((at) => ({ at, label: `${at}` }))} yTicks={(action === "good" ? [0, 1, 2] : [-2, -1, 0]).map((at) => ({ at, label: signed(at, 0) }))}>
          {(sx, sy) => (
            <>
              <path d={linePath(line(true).map(([r, v]) => [sx(r), sy(v)]))} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d={linePath(line(false).map(([r, v]) => [sx(r), sy(v)]))} fill="none" stroke="var(--sage-text)" strokeWidth="3" />
              <Marker x={sx(ratio)} y={sy(now.value)} />
            </>
          )}
        </Chart>
        <div className="flex flex-col gap-3">
          <Slider label="Ratio" value={ratio} min={0} max={2} step={0.05} shown={ratio.toFixed(2)} onChange={setRatio} />
          <Slider label="Clip range ε" value={epsilon} min={0.05} max={0.5} step={0.05} shown={epsilon.toFixed(2)} onChange={setEpsilon} />
          <Readings items={[{ label: "Objective", value: signed(now.value) }, { label: "Pull on the model", value: now.slope === 0 ? "none" : advantage > 0 ? "do it more" : "do it less" }]} />
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {now.slope === 0
          ? `The step is far enough. Beyond ${(advantage > 0 ? 1 + epsilon : 1 - epsilon).toFixed(2)} there is nothing more to gain, so the model isn't pulled any further from where the data came from.`
          : advantage > 0
            ? "A good action may still become more likely."
            : ratio > 1
              ? "A bad action has become more likely. That mistake is not clipped: the pull back stays at full strength."
              : "A bad action may still become less likely."}
      </p>
    </LabFrame>
  );
}
