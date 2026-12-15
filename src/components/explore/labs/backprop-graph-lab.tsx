"use client";

import { useState } from "react";

import { passes } from "@/lib/explore/labs/backprop";
import { LabFrame, signed, Slider } from "./parts";

const NODES = { x: [46, 40], y: [46, 120], z: [46, 206], q: [210, 80], f: [374, 140] } as const;
type Name = keyof typeof NODES;
const EDGES: readonly [Name, Name][] = [["x", "q"], ["y", "q"], ["q", "f"], ["z", "f"]];

/** f = (x + y) · z: values flow right, gradients flow back. */
export function BackpropGraphLab() {
  const [input, setInput] = useState({ x: -2, y: 5, z: -4 });
  const { q, f, dq, dx, dy, dz } = passes(input.x, input.y, input.z);
  const value = { ...input, q, f };
  const gradient = { x: dx, y: dy, z: dz, q: dq, f: 1 };
  const title = { x: "x", y: "y", z: "z", q: "x + y", f: "times z" };
  const strongest = Math.abs(dz) > Math.abs(dx) ? "z" : "x";

  return (
    <LabFrame title="Forward for the value, back for the gradient" note="Each gradient says how much the result changes when that number rises by 1. A network does the same with billions of numbers.">
      <div className="grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <svg viewBox="0 0 440 250" className="w-full" role="img" aria-label={`x ${input.x}, y ${input.y}, z ${input.z}. The sum is ${q}, the result ${f}. Gradients: x ${dx}, y ${dy}, z ${dz}.`}>
          {EDGES.map(([from, to]) => (
            <line key={from} x1={NODES[from][0]} y1={NODES[from][1]} x2={NODES[to][0]} y2={NODES[to][1]} stroke="var(--border)" strokeWidth="2" />
          ))}
          {(Object.keys(NODES) as Name[]).map((name) => {
            const [cx, cy] = NODES[name];
            return (
              <g key={name} textAnchor="middle" fontSize="14">
                <rect x={cx - 42} y={cy - 33} width="84" height="66" rx="8" fill="var(--muted)" stroke="var(--border)" />
                <text x={cx} y={cy - 14} fontSize="12.5" fill="var(--muted-foreground)">{title[name]}</text>
                <text x={cx} y={cy + 5} fontWeight="600" fill="var(--foreground)">{signed(value[name], 1)}</text>
                <text x={cx} y={cy + 24} className="fill-[#b3361b] dark:fill-[#ff9a86]">← {signed(gradient[name], 1)}</text>
              </g>
            );
          })}
        </svg>
        <div className="flex flex-col gap-2">
          {(["x", "y", "z"] as const).map((name) => (
            <Slider key={name} label={name} value={input[name]} min={-5} max={5} step={0.5} shown={signed(input[name], 1)} onChange={(next) => setInput((now) => ({ ...now, [name]: next }))} />
          ))}
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        Raise {strongest} by 0.1 and the result changes by about {signed(gradient[strongest] * 0.1)}. The plus sign hands its gradient on unchanged to x and y. The times sign gives each side the other side’s value.
      </p>
    </LabFrame>
  );
}
