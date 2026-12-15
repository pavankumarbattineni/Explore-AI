"use client";

import { useState } from "react";

import { EXPERTS, MOE_TOKENS, route } from "@/lib/explore/labs/moe";
import { cn } from "@/lib/utils";
import { BAR, LabFrame, percent, Readings, Slider } from "./parts";

/** Every token picks its experts; popular experts hold everybody up. */
export function MoeRouterLab() {
  const [active, setActive] = useState(2);
  const [balance, setBalance] = useState(0);
  const { tokens, load, wait } = route(active, balance);

  return (
    <LabFrame title="Which experts wake up?" note="Invented scores. In a real model the router learns them, and the experts rarely stand for subjects people would name.">
      <div className="grid gap-x-8 gap-y-2 @xl:grid-cols-2">
        <Slider label="Experts per token" value={active} min={1} max={4} step={1} shown={`${active} of ${EXPERTS}`} onChange={setActive} />
        <Slider label="Balancing" value={balance} min={0} max={1} step={0.1} shown={balance === 0 ? "off" : percent(balance)} onChange={setBalance} />
      </div>
      <div className="mt-4">
        <table className="w-full table-fixed text-center">
          <thead>
            <tr className="text-muted-foreground"><th className="w-14 text-left font-normal @xl:w-24">Token</th>{load.map((_, e) => <th key={e} className="font-normal"><span className="sr-only">Expert </span>{e + 1}</th>)}</tr>
          </thead>
          <tbody>
            {tokens.map((row, t) => (
              <tr key={t}>
                <th scope="row" className="pr-2 text-left font-normal">{MOE_TOKENS[t]}</th>
                {row.map((share, e) => (
                  <td key={e} className="p-px">
                    <span className="flex h-6 items-center justify-center rounded-sm bg-muted text-[0.6875rem] text-[var(--depth-ink)] tabular-nums @xl:text-xs" style={share ? { background: `color-mix(in srgb, var(--depth-4) ${30 + Math.round(share * 70)}%, #f3f1ea)` } : undefined}>{share > 0 && percent(share)}</span>
                  </td>
                ))}
              </tr>
            ))}
            <tr className="align-bottom">
              <th scope="row" className="pt-3 pr-2 text-left font-normal">Tokens</th>
              {load.map((count, e) => (
                <td key={e} className="px-1 pt-3">
                  <span className="flex h-20 flex-col justify-end"><span className="tabular-nums">{count}</span><span aria-hidden="true" className={cn("rounded-t-sm transition-[height] duration-200", BAR)} style={{ height: `${(count / 16) * 60}px` }} /></span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-5"><Readings items={[{ label: "Expert weights used per token", value: percent(active / EXPERTS) }, { label: "Busiest expert", value: `${Math.max(...load)} tokens` }, { label: "Time against a fair split", value: `${wait.toFixed(1)}×` }]} /></div>
      <p className="mt-4" aria-live="polite">
        {wait > 1.8 ? "A few experts get most of the work, and the others wait for them. Turn the balancing up." : wait > 1.3 ? "More even. The layer still has to wait for its busiest expert." : "The work is spread out well, so the experts finish at nearly the same time."}
      </p>
    </LabFrame>
  );
}
