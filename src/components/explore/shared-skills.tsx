"use client";

import { useKnownSkills } from "@/lib/explore/progress";
import type { Skill } from "@/lib/explore/types";
import { SkillMarker } from "./skill-marker";

const listOf = (options: Skill[]) => new Intl.ListFormat("en-GB", { type: "disjunction" }).format(options.map(({ name }) => name));

/** Steps that many roads share, set larger the more roads need them. */
export function SharedSkills({ steps, roads }: { steps: { options: Skill[]; count: number }[]; roads: number }) {
  const { known, toggle } = useKnownSkills();
  return (
    <ul className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6 [--marker:var(--depth-5)]">
      {steps.map(({ options, count }) => (
        <li key={options[0].id} className="flex items-center gap-3">
          <span className="flex gap-1">
            {options.map((skill) => <SkillMarker key={skill.id} skill={skill} known={known.has(skill.id)} onToggle={() => toggle(skill.id)} />)}
          </span>
          <span>
            <span className="font-strata block leading-none" style={{ fontSize: `${(1.125 + (count / roads) * 1.75).toFixed(2)}rem` }}>{listOf(options)}</span>
            <span className="mt-1 block text-[0.8125rem] text-muted-foreground">{count} of {roads} roads</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
