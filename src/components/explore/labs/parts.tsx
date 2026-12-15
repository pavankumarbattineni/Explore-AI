"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

interface LabFrameProps {
  title: string;
  /** What is simplified, so that nobody takes a toy for the real thing. */
  note?: string;
  children: React.ReactNode;
}

/** An instrument on the page: what it is, the thing itself, and what it leaves out. */
export function LabFrame({ title, note, children }: LabFrameProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="@container rounded-lg border border-border bg-card font-sans text-sm leading-normal">
      <h3 id={id} className="px-4 pt-4 text-[0.9375rem] font-semibold @xl:px-6 @xl:pt-5">{title}</h3>
      <div className="px-4 py-4 @xl:px-6 @xl:py-5">{children}</div>
      {note && <p className="border-t border-border-soft px-4 py-3 text-[0.8125rem] text-muted-foreground @xl:px-6">{note}</p>}
    </section>
  );
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  /** The value as people read it. */
  shown: string;
  onChange: (value: number) => void;
}

export function Slider({ label, value, min, max, step, shown, onChange }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="font-medium tabular-nums">{shown}</output>
      </div>
      <input
        id={id}
        type="range"
        className="explore-range h-7 cursor-pointer"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={shown}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

interface ChoiceProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  hideLabel?: boolean;
}

/** One of a few options, as native radio buttons drawn as a row. */
export function Choice<T extends string>({ label, value, options, onChange, hideLabel }: ChoiceProps<T>) {
  const name = useId();
  return (
    <fieldset>
      <legend className={hideLabel ? "sr-only" : "mb-1.5"}>{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "relative flex min-h-9 cursor-pointer items-center rounded-md border border-input px-3 py-1.5 has-focus-visible:ring-2 has-focus-visible:ring-ring",
              option.value === value ? "border-transparent bg-primary font-medium text-primary-foreground" : "hover:bg-accent",
            )}
          >
            <input type="radio" name={name} value={option.value} checked={option.value === value} onChange={() => onChange(option.value)} className="sr-only" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-2.5">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-4 shrink-0 accent-[var(--sage-text)]" />
      {label}
    </label>
  );
}

export const percent = (share: number) => (share > 0 && share < 0.005 ? "<1%" : `${Math.round(share * 100)}%`);

/** The fill of every measured bar: deep on light pages, light on dark ones. */
export const BAR = "bg-[var(--depth-5)] dark:bg-[var(--depth-4)] motion-reduce:transition-none";

/** The lab's result in two or three numbers. */
export function Readings({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3" aria-live="polite">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
          <dd className="text-lg font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A number as text with a real minus sign. */
export const signed = (value: number, digits = 2) => (Math.abs(value) < 0.5 * 10 ** -digits ? (0).toFixed(digits) : value.toFixed(digits)).replace("-", "−");

/** 70000000000 as "70 billion". */
export function inWords(value: number): string {
  const [size, name] = value >= 1e12 ? [1e12, " trillion"] : value >= 1e9 ? [1e9, " billion"] : value >= 1e6 ? [1e6, " million"] : [1, ""];
  return (value / size).toLocaleString("en-GB", { maximumFractionDigits: size === 1 ? 0 : value / size < 100 ? 1 : 0 }) + name;
}
