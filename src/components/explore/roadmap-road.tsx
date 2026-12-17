"use client";

import Link from "next/link";

import { useKnownSkills } from "@/lib/explore/progress";
import type { Roadmap, Skill } from "@/lib/explore/types";
import { SkillMarker } from "./skill-marker";
import { pressure, stratum } from "./strata";

/** The climb: each stage's layer, from the floor up. The job itself is layer 1. */
export const CLIMB = [8, 7, 6, 5, 4, 2];

// Heights in pixels, so that markers and road agree at every width.
const SIGN = 132;
const STEP = 92;
const FOOT = 28;
const BEND = 900;
/** The layer of the job, where the road ends. */
const END = 150;

/** How far the road is to the right of its middle at height y, from -1 to 1. */
const sway = (y: number) => Math.sin((y / BEND) * 2 * Math.PI);
const left = (y: number) => `calc(var(--mid) + var(--reach) * ${sway(y).toFixed(4)})`;
const line = (from: number, to: number) => {
  const points: string[] = [];
  for (let y = from; y < to; y += 8) points.push(`${sway(y).toFixed(4)},${y}`);
  return `M${[...points, `${sway(to).toFixed(4)},${to}`].join("L")}`;
};

function lay(roadmap: Roadmap) {
  let y = 0;
  let last = 0;
  const stages = roadmap.stages.map(({ title, steps }) => {
    const top = y;
    const stops = steps.map((options, i) => {
      const at = top + SIGN + STEP * (i + 0.5);
      const stop = { options, at, from: last };
      last = at;
      return stop;
    });
    y = top + SIGN + STEP * steps.length + FOOT;
    return { title, top, height: y - top, stops };
  });
  return { stages, end: y + END / 2, last, height: y + END };
}

/** One job's road, winding up through six layers. */
export function RoadmapRoad({ roadmap }: { roadmap: Roadmap }) {
  const { known, toggle } = useKnownSkills();
  const { stages, end, last, height } = lay(roadmap);
  const stops = stages.flatMap((stage) => stage.stops);
  const isKnown = ({ options }: { options: Skill[] }) => options.some(({ id }) => known.has(id));
  const done = stops.filter(isKnown).length;
  return (
    <>
      <p role="status" className="px-4 pb-8 text-[0.9375rem] font-medium @3xl:px-6">
        {done === 0 ? `${stops.length} steps. Press a marker once you know it.` : done === stops.length ? "You know every step of this road." : `You know ${done} of ${stops.length} steps.`}
      </p>
      <div className="relative overflow-hidden [--mid:17%] [--reach:8%] @3xl:[--mid:30%] @3xl:[--reach:min(15%,13rem)]">
        <div aria-hidden="true" className="absolute inset-y-0 z-10" style={{ left: "calc(var(--mid) - var(--reach))", width: "calc(var(--reach) * 2)" }}>
          <svg viewBox={`-1 0 2 ${height}`} preserveAspectRatio="none" width="100%" height={height} fill="none" className="block overflow-visible">
            <path d={line(-20, end)} stroke="rgba(29,39,25,0.28)" strokeWidth={34} vectorEffect="non-scaling-stroke" />
            <path d={line(-20, end)} stroke="#f7f5ef" strokeWidth={29} vectorEffect="non-scaling-stroke" />
            <path d={line(-20, end)} stroke="#8aa67f" strokeWidth={2.5} strokeDasharray="11 12" vectorEffect="non-scaling-stroke" />
            {done === stops.length && <path d={line(last, end)} stroke="#e8412c" strokeWidth={8} vectorEffect="non-scaling-stroke" />}
            {stops.filter(isKnown).map(({ from, at }) => <path key={at} d={line(from, at)} stroke="#e8412c" strokeWidth={8} vectorEffect="non-scaling-stroke" />)}
          </svg>
        </div>
        <ol>
          {stages.map((stage, i) => (
            <li key={stage.title} style={{ ...stratum(CLIMB[i]), height: stage.height }} className="stratum relative">
              <h2
                className="font-strata absolute right-4 flex -translate-y-1/2 items-baseline pl-12 text-[2rem] leading-[0.95] @3xl:pl-20 @3xl:text-[4.75rem]"
                style={{ ...pressure(CLIMB[i]), top: SIGN / 2 + 8, left: left(stage.top + SIGN / 2 + 8) }}
              >
                {stage.title}
              </h2>
              <ol>
                {stage.stops.map(({ options, at }) => (
                  <li key={at} className="absolute right-4 z-20 flex -translate-y-1/2 items-center gap-3 @3xl:gap-6" style={{ top: at - stage.top, left: `calc(${left(at)} - 1.5rem)` }}>
                    <span className="flex gap-1">
                      {options.map((skill) => <SkillMarker key={skill.id} skill={skill} known={known.has(skill.id)} onToggle={() => toggle(skill.id)} />)}
                    </span>
                    <span className="min-w-0 text-[1.0625rem] leading-tight font-semibold @3xl:text-xl">
                      {options.map((skill, j) => (
                        <span key={skill.id}>
                          {j > 0 && <span className="font-normal">{j === options.length - 1 ? " or " : ", "}</span>}
                          <SkillName skill={skill} />
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </li>
          ))}
          <li style={{ ...stratum(1), height: END }} className="stratum relative">
            <div className="absolute right-4 z-20 flex -translate-y-1/2 items-center gap-3 @3xl:gap-6" style={{ top: END / 2, left: `calc(${left(end)} - 1.5rem)` }}>
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[var(--depth-ink)] bg-[#e8412c]"><span className="size-4 rounded-full bg-white" /></span>
              <p className="text-[1.0625rem] leading-tight font-semibold @3xl:text-xl">To show for it: {roadmap.goal[0].toLowerCase() + roadmap.goal.slice(1)}</p>
            </div>
          </li>
        </ol>
      </div>
    </>
  );
}

const NAME = "rounded-sm decoration-2 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring";

function SkillName({ skill: { name, link } }: { skill: Skill }) {
  if (!link) return name;
  return link.startsWith("/")
    ? <Link href={link} prefetch={false} className={NAME}>{name}</Link>
    : <a href={link} target="_blank" rel="noreferrer" className={NAME}>{name}</a>;
}
