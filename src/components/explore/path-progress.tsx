"use client";

import Link from "next/link";
import { Check } from "lucide-react";

import { formatMinutes } from "@/lib/explore/format";
import { useReadTopics } from "@/lib/explore/progress";
import { cn } from "@/lib/utils";

export interface PathStep {
  id: string;
  title: string;
  summary: string;
  minutes: number;
}

const Bar = ({ done, total }: { done: number; total: number }) => (
  <span aria-hidden="true" className="block h-2 overflow-hidden rounded-full bg-[var(--depth-2)]">
    <span className="block h-full rounded-full bg-[var(--depth-6)] transition-[width] motion-reduce:transition-none" style={{ width: `${(done / total) * 100}%` }} />
  </span>
);

/** "3 of 12 read", on the list of paths; nothing until the reader has started. */
export function PathStatus({ topics }: { topics: string[] }) {
  const { topics: read } = useReadTopics();
  const done = topics.filter((id) => read.has(id)).length;
  if (!done) return null;
  return (
    <span className="mt-3 block max-w-56 text-[0.8125rem]">
      <Bar done={done} total={topics.length} />
      <span className="mt-1 block">{done} of {topics.length} read</span>
    </span>
  );
}

/** A path's topics in order, each with a tick the reader sets. */
export function PathSteps({ steps }: { steps: PathStep[] }) {
  const { topics: read, toggle } = useReadTopics();
  const left = steps.filter(({ id }) => !read.has(id));
  const done = steps.length - left.length;
  return (
    <>
      <div className="max-w-xl px-4 pb-8 @3xl:px-6">
        <Bar done={done} total={steps.length} />
        <p className="mt-2 text-[0.9375rem]" role="status">
          {left.length === 0 ? "You have read all of it." : done === 0 ? "Tick a topic when you have read it." : `${done} of ${steps.length} read, ${formatMinutes(left.reduce((sum, step) => sum + step.minutes, 0))} to go.`}
        </p>
        {left.length > 0 && (
          <p className="mt-5">
            <Link href={`/explore/topics/${left[0].id}`} className="inline-flex min-h-11 items-center rounded-md bg-[var(--depth-7)] px-4 font-medium text-white outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
              {done ? "Go on with" : "Start with"} {left[0].title}
            </Link>
          </p>
        )}
        <p className="mt-4 text-[0.8125rem] text-muted-foreground">Progress is saved on this device.</p>
      </div>
      <ol className="px-4 pb-14 @3xl:px-6">
        {steps.map((step, i) => (
          <li key={step.id} className="grid max-w-4xl grid-cols-[2.75rem_minmax(0,1fr)_auto] items-start gap-x-3 border-t border-border-soft py-4">
            <ReadBox done={read.has(step.id)} label={`Read: ${step.title}`} onToggle={() => toggle(step.id)} />
            <div>
              <h2 className="text-[1.0625rem] leading-snug font-semibold">
                <span className="text-muted-foreground tabular-nums">{i + 1}. </span>
                <Link href={`/explore/topics/${step.id}`} className="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">{step.title}</Link>
              </h2>
              <p className="mt-0.5 text-[0.9375rem] leading-normal text-muted-foreground">{step.summary}</p>
            </div>
            <span className="text-sm whitespace-nowrap text-muted-foreground">{step.minutes} min</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function ReadBox({ done, label, onToggle }: { done: boolean; label: string; onToggle: () => void }) {
  return (
    <button type="button" role="checkbox" aria-checked={done} aria-label={label} onClick={onToggle} className="group -mt-2 flex size-11 items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span className={cn("flex size-6 items-center justify-center rounded border-2 border-[var(--depth-5)] group-hover:bg-accent", done && "bg-[var(--depth-6)] text-white group-hover:bg-[var(--depth-7)]")}>
        {done && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
      </span>
    </button>
  );
}

/** The tick at the end of a topic. */
export function ReadToggle({ id }: { id: string }) {
  const { topics, toggle } = useReadTopics();
  const done = topics.has(id);
  return (
    <div className="flex items-center">
      <ReadBox done={done} label="I have read this topic" onToggle={() => toggle(id)} />
      <span aria-hidden="true" onClick={() => toggle(id)} className="cursor-pointer text-[0.9375rem]">I have read this topic</span>
    </div>
  );
}
