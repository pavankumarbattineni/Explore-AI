"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { useKnownSkills } from "@/lib/explore/progress";
import type { RoadmapGroup } from "@/lib/explore/types";
import { cn } from "@/lib/utils";
import { CLIMB } from "./roadmap-road";
import { stratum } from "./strata";

// Heights in pixels; across, the map is 600 units wide, 100 to a stage.
const HEAD = 52;
const ROW = 46;
const GROUP = 40;
const WIDE = 600;
const FAN = 330;

/** Every road leaves from one point and is level with its job by FAN. */
function heightAt(x: number, start: number, row: number) {
  const t = Math.min(1, x / FAN);
  return start + (row - start) * t * t * (3 - 2 * t);
}
function roadTo(row: number, start: number) {
  const points: string[] = [];
  for (let x = 0; x <= FAN; x += 11) points.push(`${x},${heightAt(x, start, row).toFixed(1)}`);
  return `M${points.join("L")}L${WIDE},${row}`;
}

/** All the jobs as roads from one start. Pointing at a job lights its road and shows the stops. */
export function RoadmapFan({ groups, first }: { groups: RoadmapGroup[]; first: string }) {
  const [active, setActive] = useState(first);
  const { known } = useKnownSkills();

  const heads: { title: string; y: number }[] = [];
  const rows: { roadmap: RoadmapGroup["roadmaps"][number]; y: number }[] = [];
  let y = HEAD;
  for (const group of groups) {
    heads.push({ title: group.title, y });
    y += GROUP;
    for (const roadmap of group.roadmaps) {
      rows.push({ roadmap, y: y + ROW / 2 });
      y += ROW;
    }
  }
  const height = y + 28;
  const start = HEAD + (height - HEAD) / 2;
  const lit = rows.find(({ roadmap }) => roadmap.id === active)!;
  const stops = lit.roadmap.stages.flatMap(({ steps }, i) =>
    steps.map(([skill], k) => {
      const x = (i + (k + 0.5) / steps.length) * 100;
      return { skill, x, y: heightAt(x, start, lit.y) };
    }),
  );

  return (
    <div className="stratum relative overflow-hidden [--map:26%] @3xl:[--map:58%] @5xl:[--map:64%]" style={{ ...stratum(1), height }}>
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[var(--map)]">
        <div className="grid h-full grid-cols-6">
          {lit.roadmap.stages.map(({ title }, i) => (
            <div key={i} style={stratum(CLIMB[i])} className="stratum px-2.5 pt-3.5 text-sm leading-tight font-semibold">
              <span className="hidden @3xl:block">{title}</span>
            </div>
          ))}
        </div>
        <svg viewBox={`0 0 ${WIDE} ${height}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="fan-line" gradientUnits="userSpaceOnUse" x1="0" x2={WIDE} y1="0" y2="0">
              <stop offset="0.666" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="0.667" stopColor="#1d2719" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {rows.map(({ roadmap, y: row }) => <path key={roadmap.id} d={roadTo(row, start)} stroke="url(#fan-line)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />)}
        </svg>
        <div key={active} className="road-opens absolute inset-0">
          <svg viewBox={`0 0 ${WIDE} ${height}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
            <path d={roadTo(lit.y, start)} stroke="#f7f5ef" strokeWidth={15} vectorEffect="non-scaling-stroke" />
            <path d={roadTo(lit.y, start)} stroke="#e8412c" strokeWidth={4} vectorEffect="non-scaling-stroke" />
          </svg>
          {stops.map(({ skill, x, y: at }) => (
            <span key={skill.id} className="absolute hidden -translate-1/2 @5xl:block" style={{ left: `${(x / WIDE) * 100}%`, top: at }}>
              {skill.logo ? (
                <span className="flex size-[26px] items-center justify-center rounded-md border border-[var(--depth-ink)] bg-white">
                  <Image src={`/explore/logos/${skill.logo}`} alt="" width={18} height={18} unoptimized className="size-[18px] object-contain" />
                </span>
              ) : (
                <span className="block size-3 rounded-full border-[3px] border-[var(--depth-ink)] bg-white" />
              )}
            </span>
          ))}
        </div>
      </div>
      {groups.map((group, g) => (
        <section key={group.id} aria-labelledby={`roads-${group.id}`}>
          <h2 id={`roads-${group.id}`} className="absolute right-2 left-[var(--map)] flex items-end pl-4 text-sm @3xl:pl-6" style={{ top: heads[g].y, height: GROUP - 4 }}>{group.title}</h2>
          <ul>
            {rows.filter(({ roadmap }) => group.roadmaps.includes(roadmap)).map(({ roadmap, y: row }) => {
              const steps = roadmap.stages.flatMap((stage) => stage.steps);
              const done = steps.filter((step) => step.some(({ id }) => known.has(id))).length;
              const on = roadmap.id === active;
              return (
                <li key={roadmap.id}>
                  <Link
                    href={`/explore/roadmaps/${roadmap.id}`}
                    onMouseEnter={() => setActive(roadmap.id)}
                    onFocus={() => setActive(roadmap.id)}
                    className="absolute inset-x-0 flex items-center gap-3 pr-3 pl-[calc(var(--map)+1rem)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset @3xl:pr-6 @3xl:pl-[calc(var(--map)+1.5rem)]"
                    style={{ top: row - ROW / 2, height: ROW }}
                  >
                    <span
                      className={cn("font-strata min-w-0 flex-1 text-[1.1875rem] leading-[1.05] transition-[font-stretch] duration-300 @5xl:text-[1.375rem]", on && "@3xl:underline @3xl:decoration-[#e8412c] @3xl:decoration-[3px] @3xl:underline-offset-[5px]")}
                      style={{ fontStretch: on ? "88%" : "70%" }}
                    >
                      {roadmap.title}
                    </span>
                    {done > 0 && <span className="shrink-0 text-sm tabular-nums"><span className="sr-only">You know </span>{done} of {steps.length}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
