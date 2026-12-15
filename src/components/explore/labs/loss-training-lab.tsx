"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui";
import { averageLoss, charModelSize, createModel, invent, learn, lessons } from "@/lib/explore/labs/char-model";
import { seeded } from "@/lib/explore/labs/random";
import { Chart, linePath } from "./chart";
import { Choice, LabFrame, Readings, Slider } from "./parts";

const STEPS = 3000;
const PER_FRAME = 25;
const GUESSING = Math.log(27);
const AMOUNTS = [
  { value: "20", label: "20 words" },
  { value: "140", label: "140 words" },
] as const;
interface Measure {
  step: number;
  seen: number;
  fresh: number;
}

/** A tiny model learns to spell, in the reader's browser. */
export function LossTrainingLab() {
  const [power, setPower] = useState(-1);
  const [amount, setAmount] = useState<(typeof AMOUNTS)[number]["value"]>("140");
  const [curve, setCurve] = useState<Measure[]>([]);
  const [samples, setSamples] = useState<{ step: number; words: string[] }[]>([]);
  const [running, setRunning] = useState(false);
  const frame = useRef(0);
  const rate = 10 ** power;

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const clear = () => {
    cancelAnimationFrame(frame.current);
    setRunning(false);
    setCurve([]);
    setSamples([]);
  };

  const start = () => {
    const { train, held } = lessons(Number(amount));
    const model = createModel();
    const random = seeded(9);
    const perFrame = matchMedia("(prefers-reduced-motion: reduce)").matches ? STEPS : PER_FRAME;
    const measures: Measure[] = [];
    const words: { step: number; words: string[] }[] = [];
    const measure = () => {
      measures.push({ step: model.step, seen: averageLoss(model, train), fresh: averageLoss(model, held) });
      if ([0, 300, STEPS].includes(model.step)) words.push({ step: model.step, words: invent(model, 5, 4) });
    };
    const advance = () => {
      for (let i = 0; i < perFrame && model.step < STEPS; i++) {
        learn(model, train, rate, 32, random);
        if (model.step % 100 === 0) measure();
      }
      setCurve([...measures]);
      setSamples([...words]);
      if (model.step < STEPS) frame.current = requestAnimationFrame(advance);
      else setRunning(false);
    };
    clear();
    setRunning(true);
    measure();
    advance();
  };

  const last = curve.at(-1);
  const path = (key: "seen" | "fresh", sx: (v: number) => number, sy: (v: number) => number) => linePath(curve.map((m) => [sx(m.step), sy(Math.min(m[key], 5))]));

  const verdict = () => {
    if (!last || running) return "It will invent five words before, during and after training.";
    if (!(last.seen < GUESSING + 0.1)) return "The steps were too large: the loss jumps about and doesn't settle. Try a smaller learning rate.";
    if (last.seen > 2.75) return "It has hardly learned anything yet. The steps were too small.";
    const best = curve.reduce((a, b) => (b.fresh < a.fresh ? b : a));
    if (last.fresh - best.fresh > 0.3) return `From step ${best.step.toLocaleString("en-GB")} on, the red line rises: it learns its practice words by heart and gets worse at new ones. That is overfitting. The cure is more text, or stopping there.`;
    return "Both lines fell: it learned something about spelling that also holds for new words. Now try 20 words, or another learning rate.";
  };

  return (
    <LabFrame title="What does learning look like?" note={`A real network, trained in your browser: ${charModelSize().toLocaleString("en-GB")} weights that guess the next letter from the last three. Large models do the same with tokens, and are many millions of times bigger.`}>
      <div className="grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <div>
          <Chart label={last ? `Loss after ${last.step} steps: ${last.seen.toFixed(2)} on the words it practised, ${last.fresh.toFixed(2)} on words it has never seen.` : "Empty loss curve. Start the training."} x={[0, STEPS]} y={[0, 5]} xTitle="Steps" xTicks={[0, 1000, 2000, 3000].map((at) => ({ at, label: at.toLocaleString("en-GB") }))} yTicks={[0, 1, 2, 3, 4, 5].map((at) => ({ at, label: `${at}` }))}>
            {(sx, sy) => (
              <>
                <line x1={sx(0)} x2={sx(STEPS)} y1={sy(GUESSING)} y2={sy(GUESSING)} stroke="currentColor" strokeDasharray="4 4" />
                <text x={sx(STEPS)} y={sy(4.1)} textAnchor="end" fontSize="14" fill="currentColor">dashed: pure guessing</text>
                <path d={path("seen", sx, sy)} fill="none" stroke="var(--sage-text)" strokeWidth="2.5" />
                <path d={path("fresh", sx, sy)} fill="none" stroke="var(--highlight)" strokeWidth="2.5" />
              </>
            )}
          </Chart>
          <p className="mt-2 flex flex-wrap gap-x-5">
            <span><span aria-hidden="true" className="mr-1.5 inline-block h-0.5 w-5 bg-[var(--sage-text)] align-middle" />words it practised</span>
            <span><span aria-hidden="true" className="mr-1.5 inline-block h-0.5 w-5 bg-highlight align-middle" />words it never saw</span>
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Slider label="Learning rate" value={power} min={-2.5} max={1} step={0.25} shown={`${Number(rate.toPrecision(2))}`} onChange={(value) => { clear(); setPower(value); }} />
          <Choice label="Text to practise on" value={amount} options={AMOUNTS} onChange={(value) => { clear(); setAmount(value); }} />
          <div><Button type="button" size="sm" disabled={running} onClick={start}>{running ? "Training…" : last ? "Train again" : "Train"}</Button></div>
          {last && <Readings items={[{ label: "Loss, practised", value: last.seen.toFixed(2) }, { label: "Loss, never seen", value: last.fresh.toFixed(2) }]} />}
        </div>
      </div>
      {samples.length > 0 && (
        <dl className="mt-4 grid gap-x-4 gap-y-1 @lg:grid-cols-[8rem_1fr]">
          {samples.map(({ step, words }) => (
            <div key={step} className="contents">
              <dt className="text-muted-foreground">{step === 0 ? "Before training" : `After ${step.toLocaleString("en-GB")}`}</dt>
              <dd className="mb-2 break-words @lg:mb-0">{words.join(", ")}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-4" aria-live="polite">{verdict()}</p>
    </LabFrame>
  );
}
