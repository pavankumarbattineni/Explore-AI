"use client";

import { useState } from "react";

import { LabFrame, Slider } from "./parts";

const WIDTH = 560;
const HEIGHT = 220;
const TOP = 5;
const x = (p: number) => 34 + p * (WIDTH - 50);
const y = (loss: number) => 12 + (1 - loss / TOP) * (HEIGHT - 44);
const CURVE = Array.from({ length: 100 }, (_, i) => Math.exp(-TOP) + (i / 99) * (1 - Math.exp(-TOP)))
  .map((p, i) => `${i ? "L" : "M"}${x(p).toFixed(1)} ${y(-Math.log(p)).toFixed(1)}`)
  .join("");

/** The penalty for the probability given to the token that really came. */
export function LossFigure() {
  const [p, setP] = useState(0.81);
  const loss = -Math.log(p);
  const perplexity = Math.exp(loss).toFixed(1);
  return (
    <LabFrame title="“She opened the umbrella because it was raining”">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block w-full max-w-2xl text-muted-foreground" role="img" aria-label={`The loss curve. At ${Math.round(p * 100)}% the loss is ${loss.toFixed(2)}.`}>
        {[0, 1, 2, 3, 4, 5].map((value) => (
          <g key={value}>
            <line x1={x(0)} x2={x(1)} y1={y(value)} y2={y(value)} stroke="var(--border)" />
            <text x={24} y={y(value) + 4.5} textAnchor="end" fontSize="13" fill="currentColor">{value}</text>
          </g>
        ))}
        {[0, 0.5, 1].map((value) => (
          <text key={value} x={x(value)} y={HEIGHT - 8} textAnchor={value === 1 ? "end" : "middle"} fontSize="13" fill="currentColor">{value * 100}%</text>
        ))}
        <path d={CURVE} fill="none" stroke="var(--sage-text)" strokeWidth="2.5" />
        <line x1={x(p)} x2={x(p)} y1={y(loss)} y2={y(0)} stroke="var(--highlight)" strokeWidth="1.5" />
        <circle cx={x(p)} cy={y(loss)} r="6" fill="var(--highlight)" stroke="var(--card)" strokeWidth="2" />
      </svg>
      <div className="mt-3 max-w-2xl">
        <Slider label="Probability the model gave to “raining”" value={p} min={0.01} max={0.99} step={0.01} shown={`${Math.round(p * 100)}%`} onChange={setP} />
        <p className="mt-1" aria-live="polite">
          The loss is {loss.toFixed(2)}. Perplexity is {perplexity}: as unsure as choosing among {perplexity} equally likely tokens.
        </p>
      </div>
    </LabFrame>
  );
}
