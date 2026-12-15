"use client";

import { useState } from "react";

import { convolve, FILTERS, look, PICTURES } from "@/lib/explore/labs/convolution";
import { Choice, LabFrame, signed, Toggle } from "./parts";

const PICTURE_NAMES = [
  { value: "seven", label: "A seven" },
  { value: "window", label: "A window" },
  { value: "half", label: "Half and half" },
] as const;
const FILTER_NAMES = [
  { value: "vertical", label: "Upright edges" },
  { value: "horizontal", label: "Level edges" },
  { value: "blur", label: "Blur" },
  { value: "sharpen", label: "Sharpen" },
] as const;

/** Positive is green, negative red, nothing is paper. */
const shade = (value: number, most: number) =>
  value === 0 ? "#f3f1ea" : `color-mix(in srgb, ${value > 0 ? "var(--depth-6)" : "#c9492c"} ${Math.round((Math.abs(value) / most) * 100)}%, #f3f1ea)`;

/** Slide a 3×3 filter over a small picture. */
export function ConvolutionLab() {
  const [picture, setPicture] = useState<keyof typeof PICTURES>("seven");
  const [filter, setFilter] = useState<keyof typeof FILTERS>("vertical");
  const [wide, setWide] = useState(false);
  const [spot, setSpot] = useState({ r: 2, c: 4 });

  const stride = wide ? 2 : 1;
  const image = PICTURES[picture];
  const out = convolve(image, FILTERS[filter], stride);
  const most = Math.max(...out.flat().map(Math.abs), 1);
  const r = Math.min(spot.r, out.length - 1);
  const c = Math.min(spot.c, out.length - 1);
  const result = look(image, FILTERS[filter], r * stride, c * stride);
  const inPatch = (row: number, column: number) => row >= r * stride && row < r * stride + 3 && column >= c * stride && column < c * stride + 3;

  return (
    <LabFrame title="What does the filter see?" note="In a trained network nobody writes these nine numbers. They are learned.">
      <div className="mb-5 flex flex-wrap gap-x-8 gap-y-3">
        <Choice label="Picture" value={picture} options={PICTURE_NAMES} onChange={setPicture} />
        <Choice label="Filter" value={filter} options={FILTER_NAMES} onChange={setFilter} />
      </div>
      <div className="grid items-start gap-6 @lg:grid-cols-[1fr_auto_1fr]">
        <div className="max-w-72">
          <p className="mb-2">Picture, 10 × 10</p>
          <div aria-hidden="true" className="grid grid-cols-10 gap-px">
            {image.flatMap((row, i) =>
              row.map((value, j) => (
                <span key={`${i}-${j}`} className="aspect-square" style={{ background: value ? "var(--depth-7)" : "#f3f1ea", boxShadow: inPatch(i, j) ? "inset 0 0 0 2px var(--highlight)" : undefined }} />
              )),
            )}
          </div>
        </div>
        <div>
          <p className="mb-2">Filter</p>
          <table className="text-center tabular-nums">
            <tbody>
              {FILTERS[filter].map((row, i) => (
                <tr key={i}>{row.map((value, j) => <td key={j} className="size-10 border border-border">{filter === "blur" ? "⅑" : signed(value, 0)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="max-w-72">
          <p className="mb-2">Result, {out.length} × {out.length}: pick a cell</p>
          <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${out.length}, 1fr)` }}>
            {out.flatMap((row, i) =>
              row.map((value, j) => (
                <button
                  key={`${i}-${j}`}
                  type="button"
                  aria-label={`Row ${i + 1}, column ${j + 1}: ${signed(value, 1)}`}
                  aria-pressed={i === r && j === c}
                  onClick={() => setSpot({ r: i, c: j })}
                  onMouseEnter={() => setSpot({ r: i, c: j })}
                  className="aspect-square cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-highlight"
                  style={{ background: shade(value, most) }}
                />
              )),
            )}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p aria-live="polite">Nine pixels times nine numbers, added up: <strong className="font-semibold tabular-nums">{signed(result, 1)}</strong>{result === 0 && ". The filter finds nothing here"}.</p>
        <Toggle label="Move two pixels at a time (stride 2)" checked={wide} onChange={setWide} />
      </div>
    </LabFrame>
  );
}
