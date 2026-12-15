"use client";

import { useState } from "react";

import { requestCost, type Part } from "@/lib/explore/labs/context-budget";
import { stratum } from "../strata";
import { Choice, LabFrame, percent, Readings, Slider } from "./parts";

const WINDOW = 200;
const CHANGES = [
  { value: "5", label: "A new message" },
  { value: "3", label: "Other documents" },
  { value: "1", label: "One more tool" },
  { value: "0", label: "The time, at the very top" },
] as const;
type Change = (typeof CHANGES)[number]["value"];
const SAYS: Record<Change, string> = {
  "5": "Only the new message is read afresh. This is how it should be: add at the end, never change the beginning.",
  "3": "Everything from the documents on is read again, the whole conversation included.",
  "1": "The tools stand near the top. One new tool, and nearly everything is read again.",
  "0": "One changing figure at the very top, and nothing can be reused. The most expensive line in the whole prompt.",
};

/** What is in the window, and what a change costs. */
export function ContextBudgetLab() {
  const [sizes, setSizes] = useState({ documents: 40, history: 60 });
  const [change, setChange] = useState<Change>("5");
  const parts: Part[] = [
    { id: "rules", name: "Instructions", size: 4 },
    { id: "tools", name: "Tools", size: 12 },
    { id: "notes", name: "Notes", size: 4 },
    { id: "documents", name: "Documents", size: sizes.documents },
    { id: "history", name: "Conversation", size: sizes.history },
    { id: "new", name: "New message", size: 1 },
  ];
  const changed = Number(change);
  const { total, cached, left, cost } = requestCost(parts, changed, WINDOW);

  return (
    <LabFrame title="What fits, and what has to be read again?" note="A window of 200,000 tokens. Reading from the cache is priced at a tenth, as with most providers. Writing to the cache and the length of the answer are left out.">
      <Choice label="What changes since the last request?" value={change} options={CHANGES} onChange={setChange} />
      <div className="mt-5 flex h-16 overflow-hidden rounded-md bg-muted" role="img" aria-label={`${total} thousand of 200 thousand tokens are used. ${cached} thousand come from the cache.`}>
        {parts.map((part, i) => (
          <div key={part.id} style={{ ...stratum(i < changed ? 2 : 6), width: `${(part.size / WINDOW) * 100}%` }} className="stratum min-w-px border-r border-[var(--card)]" />
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-3 rounded-sm bg-[var(--depth-2)] align-[-1px] ring-1 ring-border" />from the cache</span>
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-3 rounded-sm bg-[var(--depth-6)] align-[-1px]" />read again</span>
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-3 rounded-sm bg-muted align-[-1px] ring-1 ring-border" />free</span>
      </p>
      <div className="mt-5 grid gap-6 @2xl:grid-cols-2">
        <table className="w-full">
          <thead className="sr-only"><tr><th>Part</th><th>Tokens</th><th>Read from</th></tr></thead>
          <tbody>
            {parts.map((part, i) => (
              <tr key={part.id} className="border-b border-border-soft">
                <th scope="row" className="py-1.5 text-left font-normal">{part.name}</th>
                <td className="py-1.5 text-right tabular-nums">{part.size},000</td>
                <td className="w-28 py-1.5 pl-4">{i < changed ? "cache" : "read again"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-3">
          <Slider label="Documents" value={sizes.documents} min={5} max={100} step={5} shown={`${sizes.documents},000 tokens`} onChange={(documents) => setSizes((now) => ({ ...now, documents }))} />
          <Slider label="Conversation so far" value={sizes.history} min={5} max={120} step={5} shown={`${sizes.history},000 tokens`} onChange={(history) => setSizes((now) => ({ ...now, history }))} />
          <Readings items={[{ label: left >= 0 ? "Free" : "Too much by", value: `${Math.abs(left)},000` }, { label: "Cost, against no cache", value: percent(cost / total) }]} />
        </div>
      </div>
      <p className="mt-4" aria-live="polite">{left < 0 ? "Too much for the window. Leave documents out, or have the older conversation summarised. A summary changes the text, so the request after it is expensive once." : SAYS[change]}</p>
    </LabFrame>
  );
}
