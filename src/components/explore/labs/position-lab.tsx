"use client";

import { useState } from "react";

import { alibiPenalty, ropeScore, speeds } from "@/lib/explore/labs/position";
import { Chart, linePath, Marker } from "./chart";
import { Choice, LabFrame, signed, Slider } from "./parts";

const METHODS = [
  { value: "none", label: "No position" },
  { value: "alibi", label: "ALiBi" },
  { value: "rope", label: "RoPE" },
] as const;
type Method = (typeof METHODS)[number]["value"];
const FAR = 60;

function Dial({ first, second, speed }: { first: number; second: number; speed: number }) {
  const hand = (angle: number, colour: string) => <line x1="0" y1="0" x2={Math.cos(angle) * 0.82} y2={-Math.sin(angle) * 0.82} stroke={colour} strokeWidth="0.09" strokeLinecap="round" />;
  return (
    <figure>
      <svg viewBox="-1.05 -1.05 2.1 2.1" aria-hidden="true">
        <circle r="1" fill="var(--muted)" stroke="var(--border)" strokeWidth="0.03" />
        {hand(first * speed, "var(--sage-text)")}
        {hand(second * speed, "var(--highlight)")}
      </svg>
      <figcaption className="mt-1 text-center text-[0.8125rem] text-muted-foreground tabular-nums">{Number(((speed * 180) / Math.PI).toPrecision(2))}°</figcaption>
    </figure>
  );
}

/** Two equal words, some distance apart: what does their position do to the score? */
export function PositionLab() {
  const [method, setMethod] = useState<Method>("rope");
  const [first, setFirst] = useState(3);
  const [distance, setDistance] = useState(6);
  const base = 1000;
  const score = (d: number) => ({ none: 1, alibi: 1 + alibiPenalty(d, 1 / 32), rope: ropeScore(d, base) })[method];
  const curve = Array.from({ length: 241 }, (_, i) => (i / 240) * FAR);

  return (
    <LabFrame title="The same word twice, at two places" note="The figure under each dial is its turn per place. Eight numbers per word, so four dials, and a base of 1,000. Real models have 64 dials or so per head. ALiBi is drawn for one head with a slope of 1/32.">
      <Choice label="Method" value={method} options={METHODS} onChange={setMethod} />
      <div className="mt-5 grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <Chart label={`Score against distance. At ${distance} places the score is ${signed(score(distance))}.`} x={[0, FAR]} y={[-1, 1]} xTitle="Places apart" xTicks={[0, 20, 40, 60].map((at) => ({ at, label: `${at}` }))} yTicks={[-1, 0, 1].map((at) => ({ at, label: signed(at, 0) }))}>
          {(sx, sy) => (
            <>
              <path d={linePath(curve.map((d) => [sx(d), sy(score(d))]))} fill="none" stroke="var(--sage-text)" strokeWidth="2.5" />
              <Marker x={sx(distance)} y={sy(score(distance))} />
            </>
          )}
        </Chart>
        <div className="flex flex-col gap-2">
          <Slider label="First word at place" value={first} min={0} max={40} step={1} shown={`${first}`} onChange={setFirst} />
          <Slider label="Second word, further on by" value={distance} min={0} max={FAR} step={1} shown={`${distance}`} onChange={setDistance} />
          {method === "rope" && (
            <div className="mt-2 grid max-w-80 grid-cols-4 gap-3">
              {speeds(base).map((speed) => <Dial key={speed} first={first} second={first + distance} speed={speed} />)}
            </div>
          )}
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {method === "none" && "Every distance scores the same. The model would see a bag of words."}
        {method === "alibi" && `Nearby words count for more. ${distance} places cost ${signed(-alibiPenalty(distance, 1 / 32))} points.`}
        {method === "rope" && `The score is ${signed(score(distance))}. Move the first word: both hands turn, the angle between them stays, and so does the score. Only the distance counts.`}
      </p>
    </LabFrame>
  );
}
