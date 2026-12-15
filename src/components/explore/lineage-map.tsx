"use client";

import Link from "next/link";
import { useMemo, useRef } from "react";
import { parseAsString, useQueryState } from "nuqs";

import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { pressure, stratum } from "./strata";

export interface MapNode {
  id: string;
  name: string;
  /** Left out for things that have no mark, such as topics. */
  logo?: string | null;
}
export interface MapLayer {
  id: string;
  title: string;
  /** 1 (surface) to 8 (floor). */
  depth: number;
  nodes: MapNode[];
}

interface LineageMapProps {
  /** The surface first. */
  layers: MapLayer[];
  /** What each node rests on. */
  below: Record<string, string[]>;
  /** The node shown before the reader picks one. */
  start: string;
  /** Where a node's own page is, without its id. */
  base: string;
  words: {
    /** Over the nodes it rests on, and what stands there when there are none. */
    below: string;
    nothingBelow: string;
    /** Over the nodes that rest on it. */
    above: string;
    nothingAbove: string;
    /** Over the layers. */
    all: string;
  };
}

/** Everything reached from `id` by following `next`, without `id`. */
function reach(id: string, next: Record<string, string[]>): Set<string> {
  const found = new Set<string>();
  const queue = [...(next[id] ?? [])];
  while (queue.length) {
    const at = queue.pop()!;
    if (found.has(at)) continue;
    found.add(at);
    queue.push(...(next[at] ?? []));
  }
  return found;
}

/** Height of one row in the picture, in pixels. */
const ROW = 48;

/** Curves from the middle of one side to each of `count` rows, spread evenly around the middle. */
function Fan({ count, rows, flip }: { count: number; rows: number; flip?: boolean }) {
  const middle = (rows * ROW) / 2;
  return (
    <svg aria-hidden="true" viewBox={`0 0 100 ${rows * ROW}`} preserveAspectRatio="none" style={{ height: rows * ROW }} className={cn("block w-full", flip && "-scale-x-100")}>
      {Array.from({ length: count }, (_, i) => {
        const y = middle + (i - (count - 1) / 2) * ROW;
        return <path key={i} d={`M0 ${middle}C55 ${middle} 45 ${y} 100 ${y}`} fill="none" stroke="var(--depth-4)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
  );
}

/**
 * Things that rest on one another. The picked one stands in the middle, with
 * what it rests on to the left and what rests on it to the right. Under it, all
 * of them in layers, to pick from.
 */
export function LineageMap({ layers, below, start, base, words }: LineageMapProps) {
  const [picked, setPicked] = useQueryState("pick", parseAsString.withDefault(start));
  const picture = useRef<HTMLDivElement>(null);
  const nodes = useMemo(() => new Map(layers.flatMap((layer) => layer.nodes).map((node) => [node.id, node])), [layers]);
  const above = useMemo(() => {
    const lists: Record<string, string[]> = {};
    for (const [id, list] of Object.entries(below)) for (const other of list) (lists[other] ??= []).push(id);
    return lists;
  }, [below]);

  const current = nodes.get(picked) ?? nodes.get(start)!;
  const before = below[current.id] ?? [];
  const after = above[current.id] ?? [];
  const direct = new Set([...before, ...after]);
  const distant = useMemo(() => new Set([...reach(current.id, below), ...reach(current.id, above)]), [current, below, above]);
  const rows = Math.max(before.length, after.length, 3);

  const pick = (id: string) => {
    void setPicked(id);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    picture.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  };
  const side = (ids: string[], title: string, nothing: string, right = false) => (
    <div className="flex flex-col justify-center @3xl:relative">
      <h3 className={cn("mb-1 text-sm text-muted-foreground @3xl:absolute @3xl:inset-x-0 @3xl:-top-9 @3xl:mb-0", !right && "@3xl:text-right")}>{title}</h3>
      {ids.length === 0 ? (
        <p className={cn("text-sm text-muted-foreground", !right && "@3xl:text-right")}>{nothing}</p>
      ) : (
        <ul>
          {ids.map((id) => {
            const node = nodes.get(id)!;
            return (
              <li key={id} className={cn("flex items-center", !right && "@3xl:justify-end")} style={{ height: ROW }}>
                <button type="button" onClick={() => pick(id)} className="flex min-h-10 min-w-0 items-center gap-2.5 rounded-md px-2 text-left text-[0.9375rem] leading-tight font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                  {node.logo !== undefined && <Logo file={node.logo} name={node.name} size={28} />}
                  <span className="line-clamp-2">{node.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );

  return (
    <>
      <div ref={picture} className="scroll-mt-12 border-t border-border px-4 pt-8 pb-12 @3xl:px-6 @3xl:pt-16">
        <div className="mx-auto grid max-w-6xl gap-6 @3xl:grid-cols-[minmax(0,1fr)_minmax(2rem,7rem)_minmax(0,15rem)_minmax(2rem,7rem)_minmax(0,1fr)] @3xl:items-center @3xl:gap-0" style={{ "--rows": `${rows * ROW}px` } as React.CSSProperties}>
          <div className="order-2 @3xl:order-none @3xl:grid @3xl:h-[var(--rows)]">{side(before, words.below, words.nothingBelow)}</div>
          <div className="hidden @3xl:block">{before.length > 0 && <Fan count={before.length} rows={rows} flip />}</div>
          <div className="order-1 flex flex-col justify-center @3xl:order-none">
            <div role="status" className="rounded-lg border-2 border-[var(--depth-5)] bg-card px-4 py-4 text-center">
              {current.logo !== undefined && <Logo file={current.logo} name={current.name} size={48} className="mb-2.5" />}
              <p className="font-strata text-xl leading-tight">{current.name}</p>
              <Link href={`${base}/${current.id}`} className="mt-2 inline-block rounded-sm text-sm underline decoration-current/35 underline-offset-[3px] outline-none hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring">Open its page</Link>
            </div>
          </div>
          <div className="hidden @3xl:block">{after.length > 0 && <Fan count={after.length} rows={rows} />}</div>
          <div className="order-3 @3xl:order-none @3xl:grid @3xl:h-[var(--rows)]">{side(after, words.above, words.nothingAbove, true)}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 px-4 pb-5 @3xl:px-6">
        <h2 className="font-strata text-2xl">{words.all}</h2>
        <ul aria-label="Marks" className="flex flex-wrap gap-x-5 gap-y-1 text-[0.8125rem]">
          <li className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded bg-white ring-1 ring-border" />Directly linked to {current.name}</li>
          <li className="flex items-center gap-2"><span aria-hidden="true" className="size-4 rounded border border-dashed border-foreground/60" />Linked through others</li>
        </ul>
      </div>
      {layers.map((layer) => (
        <section key={layer.id} aria-labelledby={`layer-${layer.id}`} style={stratum(layer.depth)} className="stratum grid gap-x-6 gap-y-3 px-4 py-5 @3xl:grid-cols-[9rem_minmax(0,1fr)] @3xl:px-6">
          <h3 id={`layer-${layer.id}`} className="font-strata text-2xl leading-none tabular-nums @3xl:pt-1.5" style={pressure(layer.depth)}>{layer.title}</h3>
          <ul className="flex flex-wrap gap-1.5">
            {layer.nodes.map((node) => (
              <li key={node.id}>
                <button
                  type="button"
                  aria-pressed={node.id === current.id}
                  onClick={() => pick(node.id)}
                  className={cn(
                    "flex min-h-9 items-center gap-2 rounded-md border border-transparent px-2 py-1 text-left text-sm leading-tight underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-current",
                    distant.has(node.id) && !direct.has(node.id) && "border-dashed border-current/60",
                    (direct.has(node.id) || node.id === current.id) && "bg-white font-medium text-[#1d2719]",
                    node.id === current.id && "ring-3 ring-highlight",
                  )}
                >
                  {node.logo !== undefined && <Logo file={node.logo} name={node.name} size={22} />}
                  {node.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
