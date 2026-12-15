"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui";
import { denoise, expectedNoise, kept, landed, SUBJECTS, type Subject } from "@/lib/explore/labs/diffusion";
import { Choice, LabFrame, percent, Readings, Slider } from "./parts";

const ARROWS = Array.from({ length: 49 }, (_, i) => [-2.1 + (i % 7) * 0.7, -2.1 + Math.floor(i / 7) * 0.7] as const);

/** Noise becomes a shape, step by step. */
export function DiffusionLab() {
  const [steps, setSteps] = useState(20);
  const [at, setAt] = useState(0);
  const [subject, setSubject] = useState<Subject>("any");
  const [guidance, setGuidance] = useState(1);
  const [seed, setSeed] = useState(1);
  const stages = useMemo(() => denoise(steps, guidance, subject, seed), [steps, guidance, subject, seed]);
  const points = stages[at];
  const level = 1 - at / steps;
  const onShape = percent(landed(points, subject));

  const says = () => {
    if (at === 0) return "Pure noise. Move the step slider slowly to the right: first the rough layout appears, then the detail.";
    if (at < steps) return "The short lines show where the points are being pulled next.";
    if (steps < 6) return "Very few steps: the points were moved too far at once, and many miss the shape.";
    if (subject !== "any" && guidance > 3) return "Strong guidance: the prompt is obeyed, but the points crowd together. Less variety, and at high values distortions.";
    if (subject !== "any" && guidance < 1) return "Weak guidance: many points ignore the prompt.";
    return "Done. The points have landed in different places, though all began as the same kind of noise.";
  };

  return (
    <LabFrame title="How does noise become a picture?" note="Each dot is a whole “picture” of only two numbers. For this shape the expected noise can be calculated exactly. With real pictures a network has to estimate it, for thousands of numbers at once.">
      <div className="grid gap-6 @2xl:grid-cols-[18rem_1fr]">
        <svg viewBox="-2.4 -2.4 4.8 4.8" className="aspect-square w-full max-w-72 rounded-md bg-muted" role="img" aria-label={`160 points after ${at} of ${steps} steps. ${onShape} lie on the shape.`}>
          <g transform="scale(1 -1)">
            {at < steps && ARROWS.map(([x, y], i) => {
              const [nx, ny] = expectedNoise(x, y, level, subject);
              const size = Math.hypot(nx, ny) || 1;
              const reach = Math.min(size, 1.5) * 0.2;
              return <line key={i} x1={x} y1={y} x2={x - (nx / size) * reach} y2={y - (ny / size) * reach} stroke="var(--muted-foreground)" strokeWidth="0.025" opacity="0.6" />;
            })}
            {points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.045" fill="var(--sage-text)" />)}
          </g>
        </svg>
        <div className="flex flex-col gap-2">
          <Slider label="Step" value={at} min={0} max={steps} step={1} shown={`${at} of ${steps}`} onChange={setAt} />
          <Slider label="Number of steps in all" value={steps} min={1} max={50} step={1} shown={`${steps}`} onChange={(value) => { setSteps(value); setAt(value); }} />
          <Choice label="Prompt" value={subject} options={SUBJECTS} onChange={(value) => { setSubject(value); setAt(steps); }} />
          {subject !== "any" && <Slider label="Guidance" value={guidance} min={0} max={8} step={0.5} shown={guidance.toFixed(1)} onChange={(value) => { setGuidance(value); setAt(steps); }} />}
          <div className="mt-1"><Button type="button" size="sm" variant="outline" onClick={() => setSeed((value) => value + 1)}>New noise</Button></div>
          <div className="mt-2"><Readings items={[{ label: "Share of noise", value: percent(1 - kept(level)) }, { label: "On the shape", value: onShape }]} /></div>
        </div>
      </div>
      <p className="mt-4" aria-live="polite">{says()}</p>
    </LabFrame>
  );
}
