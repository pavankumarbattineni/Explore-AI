"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { CANDIDATES, choices, pick, type Choice, type DecodingSettings } from "@/lib/explore/labs/decoding";
import { cn } from "@/lib/utils";
import { BAR, LabFrame, percent, Slider } from "./parts";

const START: DecodingSettings = { temperature: 1, topK: 10, topP: 1, minP: 0 };

function drawMany(list: Choice[], times: number, before: Record<string, number>): Record<string, number> {
  const draws = { ...before };
  for (let i = 0; i < times; i++) {
    const token = pick(list, Math.random());
    draws[token] = (draws[token] ?? 0) + 1;
  }
  return draws;
}

/** Shape the odds, then roll the dice. */
export function DecodingLab() {
  const [settings, setSettings] = useState(START);
  const [draws, setDraws] = useState<Record<string, number>>({});
  const list = choices(CANDIDATES, settings);
  const total = Object.values(draws).reduce((sum, value) => sum + value, 0);
  const kept = list.filter(({ share }) => share > 0).length;

  const change = (patch: Partial<DecodingSettings>) => {
    setSettings((current) => ({ ...current, ...patch }));
    setDraws({});
  };
  const draw = (times: number) => setDraws(drawMany(list, times, draws));

  return (
    <LabFrame title="The cup fell off the …" note="Ten made-up scores, shaped like a real model's. A real vocabulary has 100,000 tokens or more.">
      <div className="grid gap-6 @2xl:grid-cols-[1.3fr_1fr]">
        <table className="text-sm">
          <thead className="sr-only">
            <tr><th>Token</th><th>Chance</th><th>Times drawn</th></tr>
          </thead>
          <tbody>
            {list.map(({ token, share }) => (
              <tr key={token} className={cn(share === 0 && "text-muted-foreground")}>
                <td className="py-1 pr-3">{share === 0 ? <s>{token}</s> : token}</td>
                <td className="w-full">
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true" className={cn("h-5 min-w-px rounded-r-sm transition-[width] duration-200", BAR)} style={{ width: `${share * 78}%` }} />
                    <span className="tabular-nums">{share === 0 ? "cut" : percent(share)}</span>
                  </span>
                </td>
                <td className="p-0 text-right tabular-nums"><span className="inline-block w-10">{total > 0 && `${draws[token] ?? 0}×`}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-2">
          <Slider label="Temperature" value={settings.temperature} min={0} max={2} step={0.1} shown={settings.temperature.toFixed(1)} onChange={(temperature) => change({ temperature })} />
          <Slider label="Top-k" value={settings.topK} min={1} max={10} step={1} shown={settings.topK === 10 ? "off" : `best ${settings.topK}`} onChange={(topK) => change({ topK })} />
          <Slider label="Top-p" value={settings.topP} min={0.05} max={1} step={0.05} shown={settings.topP === 1 ? "off" : settings.topP.toFixed(2)} onChange={(topP) => change({ topP })} />
          <Slider label="Min-p" value={settings.minP} min={0} max={0.5} step={0.05} shown={settings.minP === 0 ? "off" : settings.minP.toFixed(2)} onChange={(minP) => change({ minP })} />
          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="button" size="sm" onClick={() => draw(1)}>Draw one</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => draw(100)}>Draw 100</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => change(START)}>Reset</Button>
          </div>
        </div>
      </div>
      <p className="mt-4" aria-live="polite">
        {kept === 1 ? "Only one token is left, so the answer is always the same." : `${kept} tokens can still be drawn.`}
        {total > 0 && ` Drawn ${total} ${total === 1 ? "time" : "times"}.`}
      </p>
    </LabFrame>
  );
}
