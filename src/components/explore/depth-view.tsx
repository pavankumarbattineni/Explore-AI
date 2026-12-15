"use client";

import { useEffect, useRef } from "react";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { ChevronDown, ChevronUp } from "lucide-react";

import type { Depth } from "@/lib/explore/types";
import { cn } from "@/lib/utils";
import { pressure, stratum } from "./strata";

const ALL_DEPTHS = ["plain", "how", "maths"] as const satisfies readonly Depth[];
const WITHOUT_MATHS: readonly Depth[] = ["plain", "how"];
const INFO: Record<Depth, { label: string; layer: number; ground: string }> = {
  plain: { label: "Plain words", layer: 1, ground: "" },
  how: { label: "How it works", layer: 4, ground: "bg-surface-raised/45" },
  maths: { label: "The maths", layer: 8, ground: "dark explore-deep" },
};

interface DepthViewProps {
  minutes: Record<Depth, number>;
  /** Each depth's text, already rendered on the server. */
  sections: Partial<Record<Depth, React.ReactNode>>;
}

/**
 * A topic as a descent: up to three sections, each deeper than the last. The gauge
 * shows how far down you are; whatever lies below the depth you chose stays
 * folded, and opens by itself when the browser finds text in it.
 */
export function DepthView({ minutes, sections }: DepthViewProps) {
  const [depth, setDepth] = useQueryState("depth", parseAsStringLiteral(ALL_DEPTHS).withDefault("how"));
  // Not every topic has maths: an address that asks for it opens what there is.
  const depths: readonly Depth[] = sections.maths ? ALL_DEPTHS : WITHOUT_MATHS;
  const reached = Math.min(ALL_DEPTHS.indexOf(depth), depths.length - 1);
  const refs = useRef<Partial<Record<Depth, HTMLElement | null>>>({});
  const marker = useRef<HTMLSpanElement>(null);

  const goTo = (target: Depth) => {
    if (depths.indexOf(target) > reached) void setDepth(target);
    // After React has unfolded the section.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        refs.current[target]?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
        refs.current[target]?.querySelector("h2")?.focus({ preventScroll: true });
      }),
    );
  };

  // A folded section can still be found with the browser's own search.
  useEffect(() => {
    const cleanups = depths.slice(reached + 1).map((id) => {
      const body = refs.current[id]?.querySelector<HTMLElement>("[data-body]");
      if (!body) return () => {};
      body.setAttribute("hidden", "until-found");
      const open = () => void setDepth(id);
      body.addEventListener("beforematch", open);
      return () => body.removeEventListener("beforematch", open);
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [depths, reached, setDepth]);

  // The marker moves with the page; no render needed.
  useEffect(() => {
    const scroller = refs.current.plain?.closest("main");
    if (!scroller) return;
    const update = () => {
      const line = scroller.getBoundingClientRect().top + scroller.clientHeight * 0.4;
      let at = 0;
      depths.forEach((id, i) => {
        const box = refs.current[id]?.getBoundingClientRect();
        if (box && box.top <= line) at = i + Math.min(1, (line - box.top) / box.height);
      });
      marker.current?.style.setProperty("top", `${Math.min(at / depths.length, 1) * 100}%`);
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(scroller);
    return () => {
      scroller.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [depths, reached]);

  return (
    <div className="relative">
      <nav aria-label="Depth" className="sticky top-12 z-20 border-y border-border bg-background @4xl:absolute @4xl:inset-y-0 @4xl:left-6 @4xl:z-10 @4xl:w-44 @4xl:border-0 @4xl:bg-transparent">
        <div className="@4xl:sticky @4xl:top-24 @4xl:pt-12">
          <div className="relative">
            <ol className="flex overflow-hidden @4xl:flex-col @4xl:rounded-lg @4xl:ring-1 @4xl:ring-white/20">
              {depths.map((id) => (
                <li key={id} className="flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(id)}
                    style={stratum(INFO[id].layer)}
                    className="stratum flex h-full min-h-11 w-full flex-col justify-center px-3 py-1.5 text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset @4xl:min-h-20 @4xl:pl-5"
                  >
                    <span className="font-strata text-[0.9375rem] leading-tight @4xl:text-lg" style={pressure(INFO[id].layer)}>{INFO[id].label}</span>
                    <span className="text-[0.8125rem]">{minutes[id]} min</span>
                  </button>
                </li>
              ))}
            </ol>
            <span ref={marker} aria-hidden="true" className="absolute -left-1.5 hidden h-1 w-4 -translate-y-1/2 rounded-full bg-highlight @4xl:block" />
          </div>
        </div>
      </nav>
      {depths.map((id, i) => {
        const open = i <= reached;
        const next = i === reached ? depths[i + 1] : undefined;
        return (
          <section key={id} ref={(node) => { refs.current[id] = node; }} aria-labelledby={`depth-${id}`} className={cn("@container/depth scroll-mt-28 @4xl:scroll-mt-12", open && INFO[id].ground)}>
            <div data-body hidden={!open} className="px-4 py-12 @4xl:pr-6 @4xl:pl-62 @5xl:pl-70">
              <div className="max-w-4xl">
                <h2 id={`depth-${id}`} tabIndex={-1} className="font-strata mb-6 text-3xl outline-none @4xl:text-4xl" style={pressure(INFO[id].layer)}>{INFO[id].label}</h2>
                {sections[id]}
                {id === "maths" && (
                  <button type="button" onClick={() => { void setDepth("how"); goTo("how"); }} className="mt-4 flex min-h-9 items-center gap-1.5 rounded-sm text-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                    <ChevronUp className="size-4" aria-hidden="true" /> Fold the maths
                  </button>
                )}
              </div>
            </div>
            {next && (
              <button
                type="button"
                onClick={() => goTo(next)}
                style={stratum(INFO[next].layer)}
                className="stratum relative flex min-h-20 w-full items-center justify-between gap-4 px-4 text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset @4xl:pr-6 @4xl:pl-62 @5xl:pl-70"
              >
                <span>
                  <span className="font-strata block text-xl" style={pressure(INFO[next].layer)}>Go deeper: {INFO[next].label.toLowerCase()}</span>
                  <span className="text-sm">{minutes[next]} min</span>
                </span>
                <ChevronDown className="size-6" aria-hidden="true" />
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
