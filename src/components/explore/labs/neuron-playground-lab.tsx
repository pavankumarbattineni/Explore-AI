"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui";
import { accuracy, createNet, points, predict, SHAPES, trainNet, weightCount, type Shape } from "@/lib/explore/labs/playground";
import { Choice, LabFrame, percent, Readings, Slider } from "./parts";

const GRID = 24;
const STEPS = 400;
const PER_FRAME = 8;

/** A small network learning a border, live. */
export function NeuronPlaygroundLab() {
  const [shape, setShape] = useState<Shape>("xor");
  const [layers, setLayers] = useState(0);
  const [width, setWidth] = useState(4);
  const [net, setNet] = useState(() => createNet(0, 4));
  const [running, setRunning] = useState(false);
  const frame = useRef(0);
  const data = useMemo(() => points(shape), [shape]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const reset = (next: { shape?: Shape; layers?: number; width?: number }) => {
    cancelAnimationFrame(frame.current);
    setRunning(false);
    if (next.shape) setShape(next.shape);
    if (next.layers !== undefined) setLayers(next.layers);
    if (next.width !== undefined) setWidth(next.width);
    setNet(createNet(next.layers ?? layers, next.width ?? width));
  };

  const train = () => {
    const perFrame = matchMedia("(prefers-reduced-motion: reduce)").matches ? STEPS : PER_FRAME;
    let current = net;
    const end = net.step + STEPS;
    const advance = () => {
      for (let i = 0; i < perFrame && current.step < end; i++) current = trainNet(current, data);
      setNet(current);
      if (current.step < end) frame.current = requestAnimationFrame(advance);
      else setRunning(false);
    };
    setRunning(true);
    advance();
  };

  const right = accuracy(net, data);
  return (
    <LabFrame title="Can it separate the two colours?" note="80 points and a network with a handful of weights, trained in your browser. Real networks use the same rule with billions of weights.">
      <div className="grid gap-6 @2xl:grid-cols-[18rem_1fr]">
        <svg viewBox="-1 -1 2 2" className="aspect-square w-full max-w-72 rounded-md" role="img" aria-label={`The border the network has learned. ${percent(right)} of the points are on the right side.`}>
          {Array.from({ length: GRID * GRID }, (_, i) => {
            const size = 2 / GRID;
            const [x, y] = [-1 + (i % GRID) * size, -1 + Math.floor(i / GRID) * size];
            const share = Math.round(predict(net, x + size / 2, y + size / 2) * 100);
            return <rect key={i} x={x} y={y} width={size * 1.03} height={size * 1.03} fill={`color-mix(in srgb, var(--depth-4) ${share}%, #f0cfc0)`} />;
          })}
          {data.map(({ x, y, label }, i) => (
            <circle key={i} cx={x} cy={y} r="0.035" fill={label ? "var(--depth-8)" : "#b3361b"} stroke="#fff" strokeWidth="0.01" />
          ))}
        </svg>
        <div className="flex flex-col gap-3">
          <Choice label="Points" value={shape} options={SHAPES} onChange={(value) => reset({ shape: value })} />
          <Slider label="Hidden layers" value={layers} min={0} max={3} step={1} shown={layers === 0 ? "none" : `${layers}`} onChange={(value) => reset({ layers: value })} />
          <Slider label="Neurons per hidden layer" value={width} min={1} max={8} step={1} shown={`${width}`} onChange={(value) => reset({ width: value })} />
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" disabled={running} onClick={train}>{running ? "Training…" : net.step ? "Train further" : "Train"}</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => reset({})}>Start again</Button>
          </div>
          <Readings items={[{ label: "On the right side", value: percent(right) }, { label: "Steps", value: `${net.step}` }, { label: "Weights", value: `${weightCount(net)}` }]} />
        </div>
      </div>
      <p className="mt-4">
        {net.step === 0
          ? "Train it without a hidden layer first. Then add one and train again."
          : layers === 0 && shape !== "line"
            ? "Without a hidden layer it can only draw a straight line, and no straight line will do here."
            : right > 0.97
              ? "It found a border that fits."
              : "Not there yet. Train further, or give it more neurons."}
      </p>
    </LabFrame>
  );
}
