"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { rounds, speedUp, tokensPerRound } from "@/lib/explore/labs/speculative";
import { cn } from "@/lib/utils";
import { Chart, Marker } from "./chart";
import { LabFrame, percent, Readings, Slider } from "./parts";

/** A quick model guesses ahead, the large one checks all the guesses at once. */
export function SpeculativeLab() {
  const [accept, setAccept] = useState(0.8);
  const [guesses, setGuesses] = useState(4);
  const [cost, setCost] = useState(0.1);
  const [seed, setSeed] = useState(3);
  const speed = speedUp(accept, guesses, cost);
  const lengths = Array.from({ length: 12 }, (_, i) => i + 1);
  const best = lengths.reduce((a, b) => (speedUp(accept, b, cost) > speedUp(accept, a, cost) ? b : a));

  return (
    <LabFrame title="How far ahead should it guess?" note="Assumes every guess is accepted with the same chance. In reality easy passages go through and hard ones don't, so good systems adapt the length.">
      <div className="grid gap-6 @2xl:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-2">Five rounds</p>
          <ol className="flex flex-col gap-1.5">
            {rounds(accept, guesses, 5, seed).map((taken, i) => (
              <li key={i} className="flex flex-wrap items-center gap-1">
                <span className="sr-only">{taken} of {guesses} guesses accepted, {taken + 1} tokens written</span>
                {Array.from({ length: guesses }, (_, g) => (
                  <span key={g} aria-hidden="true" className={cn("flex h-7 w-7 items-center justify-center rounded-sm text-xs", g < taken ? "bg-[var(--depth-5)] text-white" : "border border-dashed border-input text-muted-foreground")}>{g < taken ? "✓" : "×"}</span>
                ))}
                <span aria-hidden="true" className="flex h-7 items-center rounded-sm bg-[var(--depth-2)] px-2 text-xs text-[var(--depth-ink)]">+1</span>
                <span aria-hidden="true" className="ml-1 tabular-nums">{taken + 1} tokens</span>
              </li>
            ))}
          </ol>
          <Button type="button" size="sm" variant="outline" className="mt-3" onClick={() => setSeed((value) => value + 1)}>Five new rounds</Button>
        </div>
        <div className="flex flex-col gap-2">
          <Slider label="Guesses per round" value={guesses} min={1} max={12} step={1} shown={`${guesses}`} onChange={setGuesses} />
          <Slider label="Chance a guess is accepted" value={accept} min={0.1} max={0.95} step={0.05} shown={percent(accept)} onChange={setAccept} />
          <Slider label="Cost of a guess" value={cost} min={0.02} max={0.5} step={0.02} shown={`${percent(cost)} of a large step`} onChange={setCost} />
          <Readings items={[{ label: "Tokens per round", value: tokensPerRound(accept, guesses).toFixed(2) }, { label: "Speed", value: `${speed.toFixed(2)}×` }]} />
        </div>
      </div>
      <div className="mt-5 max-w-md">
        <Chart label={`Speed against the number of guesses. The best is ${best}.`} height={180} x={[0.5, 12.5]} y={[0, Math.max(3, Math.ceil(speedUp(accept, best, cost)))]} xTitle="Guesses per round" xTicks={[1, 4, 8, 12].map((at) => ({ at, label: `${at}` }))} yTicks={[0, 1, 2, 3].map((at) => ({ at, label: `${at}×` }))}>
          {(sx, sy) => (
            <>
              {lengths.map((k) => <circle key={k} cx={sx(k)} cy={sy(speedUp(accept, k, cost))} r="3.5" fill="var(--sage-text)" />)}
              <Marker x={sx(guesses)} y={sy(speed)} />
            </>
          )}
        </Chart>
      </div>
      <p className="mt-2" aria-live="polite">
        {speed < 1 ? "Slower than without guessing. Too many guesses are thrown away." : guesses === best ? `${guesses} is the best length here.` : `${best} ${best === 1 ? "guess" : "guesses"} per round would be best here.`} The text stays exactly what the large model would have written.
      </p>
    </LabFrame>
  );
}
