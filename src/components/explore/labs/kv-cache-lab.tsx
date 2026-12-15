"use client";

import { useState } from "react";

import { cacheBytes, formatBytes } from "@/lib/explore/labs/kv-cache";
import { cn } from "@/lib/utils";
import { BAR, Choice, LabFrame, Slider, Toggle } from "./parts";

// Published shapes of Llama 3 8B and 70B.
const MODELS = {
  small: { name: "Llama 3 8B", layers: 32, heads: 32, kvHeads: 8, headSize: 128, weights: 8.03e9 },
  large: { name: "Llama 3 70B", layers: 80, heads: 64, kvHeads: 8, headSize: 128, weights: 70.6e9 },
} as const;
const OPTIONS = [{ value: "small", label: MODELS.small.name }, { value: "large", label: MODELS.large.name }] as const;
const BITS = [{ value: "16", label: "16 bits" }, { value: "8", label: "8 bits" }, { value: "4", label: "4 bits" }] as const;

/** How much memory the notes take, next to the model's own weights. */
export function KvCacheLab() {
  const [size, setSize] = useState<"small" | "large">("small");
  const [power, setPower] = useState(14);
  const [requests, setRequests] = useState(8);
  const [shared, setShared] = useState(true);
  const [bits, setBits] = useState<"16" | "8" | "4">("16");
  const model = MODELS[size];
  const tokens = 2 ** power;

  const cache = cacheBytes({ layers: model.layers, kvHeads: shared ? model.kvHeads : model.heads, headSize: model.headSize, tokens, requests, bits: Number(bits) });
  const weights = model.weights * 2;
  const most = Math.max(cache, weights);
  const ratio = cache / weights;
  const bars = [
    { label: "Cache", bytes: cache, color: BAR },
    { label: "The model itself, at 16 bits", bytes: weights, color: "bg-[var(--depth-3)] motion-reduce:transition-none dark:bg-[var(--depth-6)]" },
  ];

  return (
    <LabFrame title="How much memory do the notes need?" note="Exact for the cache itself; a real server adds working memory. Llama 3 shares keys and values between heads: switch that off to see the older design.">
      <div className="grid gap-x-10 gap-y-6 @2xl:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Choice label="Model" value={size} options={OPTIONS} onChange={setSize} />
          <Slider label="Tokens in each conversation" value={power} min={9} max={17} step={1} shown={tokens.toLocaleString("en")} onChange={setPower} />
          <Slider label="Conversations at once" value={requests} min={1} max={64} step={1} shown={String(requests)} onChange={setRequests} />
          <Choice label="Precision of the cache" value={bits} options={BITS} onChange={setBits} />
          <Toggle label={`Share keys and values (${model.kvHeads} sets instead of ${model.heads})`} checked={shared} onChange={setShared} />
        </div>
        <div className="flex flex-col justify-center gap-5">
          {bars.map(({ label, bytes, color }) => (
            <div key={label}>
              <div className="flex items-baseline justify-between gap-3">
                <span>{label}</span>
                <span className="text-xl font-semibold tabular-nums">{formatBytes(bytes)}</span>
              </div>
              <div className={cn("mt-1.5 h-9 min-w-0.5 rounded-sm transition-[width] duration-200", color)} style={{ width: `${(bytes / most) * 100}%` }} />
            </div>
          ))}
          <p aria-live="polite">
            {ratio >= 1
              ? `The notes take ${ratio.toFixed(1)} times the memory of the model.`
              : `The notes take ${ratio < 0.01 ? "under 1" : Math.round(ratio * 100)}% of the memory of the model.`}
          </p>
        </div>
      </div>
    </LabFrame>
  );
}
