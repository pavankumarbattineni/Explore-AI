"use client";

import { useState } from "react";

import { chinchilla, REAL_MODELS, scalingLoss, tokensFor } from "@/lib/explore/labs/scaling";
import { Button } from "@/components/ui";
import { Chart, linePath, Marker } from "./chart";
import { inWords, LabFrame, Readings, signed, Slider } from "./parts";

const raised = (text: string) => [...text].map((c) => (c === "." ? "·" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)])).join("");
const BILLIONS = [1, 10, 100, 1000];

/** One budget, spent on a bigger model or on more text. */
export function ScalingLawsLab() {
  const [power, setPower] = useState(23.8);
  const [size, setSize] = useState(11.5);
  const compute = 10 ** power;
  const parameters = 10 ** size;
  const tokens = tokensFor(compute, parameters);
  const rule = chinchilla(compute);
  const lossAt = (log: number) => scalingLoss(10 ** log, tokensFor(compute, 10 ** log));
  const sizes = Array.from({ length: 121 }, (_, i) => 9 + (i / 120) * 3);
  const floor = Math.floor(Math.min(...sizes.map(lossAt)) * 10) / 10;
  const loss = lossAt(size);
  const extra = loss - lossAt(Math.log10(rule.parameters));

  return (
    <LabFrame title="One budget: a bigger model, or more text?" note="The curve is the fit published with Chinchilla in 2022. Newer models use better data and architectures, and many are deliberately trained far longer, because a small model is cheaper to run.">
      <div className="grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <Chart
          label={`Predicted loss against model size for this budget. At ${inWords(parameters)} parameters it is ${loss.toFixed(2)}.`}
          x={[9, 12]}
          y={[floor, floor + 0.5]}
          xTitle="Parameters"
          xTicks={BILLIONS.map((b, i) => ({ at: 9 + i, label: b === 1000 ? "1,000B" : `${b}B` }))}
          yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((up) => floor + up).map((at) => ({ at, label: at.toFixed(1) }))}
        >
          {(sx, sy) => (
            <>
              <path d={linePath(sizes.filter((log) => lossAt(log) <= floor + 0.5).map((log) => [sx(log), sy(lossAt(log))]))} fill="none" stroke="var(--sage-text)" strokeWidth="2.5" />
              {rule.parameters > 1e9 && rule.parameters < 1e12 && (
                <g>
                  <line x1={sx(Math.log10(rule.parameters))} x2={sx(Math.log10(rule.parameters))} y1={sy(floor + 0.5)} y2={sy(floor)} stroke="currentColor" strokeDasharray="4 4" />
                  <text x={sx(Math.log10(rule.parameters)) + 6} y={sy(floor + 0.5) + 12} fontSize="13" fill="currentColor">20 tokens each</text>
                </g>
              )}
              {loss <= floor + 0.5 && <Marker x={sx(size)} y={sy(loss)} />}
            </>
          )}
        </Chart>
        <div className="flex flex-col gap-3">
          <Slider label="Budget" value={power} min={21.5} max={26} step={0.1} shown={`10${raised(power.toFixed(1))} operations`} onChange={setPower} />
          <Slider label="Parameters" value={size} min={9} max={12} step={0.05} shown={inWords(parameters)} onChange={setSize} />
          <Readings items={[{ label: "Tokens you can afford", value: inWords(tokens) }, { label: "Per parameter", value: tokens / parameters < 10 ? (tokens / parameters).toFixed(1) : Math.round(tokens / parameters).toLocaleString("en-GB") }, { label: "Predicted loss", value: loss.toFixed(2) }]} />
          <div>
            <p className="mb-1.5">Spend it like</p>
            <div className="flex flex-wrap gap-1.5">
              {REAL_MODELS.map((model) => (
                <Button key={model.name} type="button" size="sm" variant="outline" onClick={() => { setPower(Math.log10(6 * model.parameters * model.tokens)); setSize(Math.log10(model.parameters)); }}>{model.name}</Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {Math.abs(extra) < 0.01
          ? "You are close to the bottom of the curve, where the budget is spent evenly."
          : parameters > rule.parameters
            ? `Too large for this budget: it reads too little. The loss is ${signed(extra)} above the 20-token rule.`
            : `Small and well-read. The loss is ${signed(extra)} above the 20-token rule, but the model is cheap to use.`}
      </p>
    </LabFrame>
  );
}
