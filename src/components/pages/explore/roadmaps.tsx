import Link from "next/link";

import { PageIntro, TextLink } from "@/components/explore/parts";
import { RoadmapFan } from "@/components/explore/roadmap-fan";
import { RoadmapRoad } from "@/components/explore/roadmap-road";
import { SharedSkills } from "@/components/explore/shared-skills";
import { pressure, stratum } from "@/components/explore/strata";
import { roadmapGroups, roadmaps } from "@/lib/explore/content";
import type { Roadmap, Skill } from "@/lib/explore/types";

const skillsOf = (roadmap: Roadmap) => roadmap.stages.flatMap((stage) => stage.steps.flat());

/** Steps on at least five roads, the most shared first. */
const shared = (() => {
  const counts = new Map<string, { options: Skill[]; count: number }>();
  for (const options of roadmaps.flatMap((roadmap) => roadmap.stages.flatMap((stage) => stage.steps))) {
    const key = options.map(({ id }) => id).join();
    counts.set(key, { options, count: (counts.get(key)?.count ?? 0) + 1 });
  }
  return [...counts.values()].filter(({ count }) => count >= 5).sort((a, b) => b.count - a.count);
})();

/** The jobs with the fewest steps left for somebody who has walked this road. */
function nearest(roadmap: Roadmap) {
  const known = new Set(skillsOf(roadmap).map(({ id }) => id));
  return roadmaps
    .filter((other) => other !== roadmap)
    .map((other) => ({ roadmap: other, left: other.stages.flatMap((stage) => stage.steps).filter((step) => !step.some(({ id }) => known.has(id))).length }))
    .sort((a, b) => a.left - b.left)
    .slice(0, 3);
}

export function RoadmapsPage() {
  return (
    <>
      <PageIntro title="Roadmaps">{roadmaps.length} AI jobs and the road to each one. Pick where you want to come out.</PageIntro>
      <RoadmapFan groups={roadmapGroups} first="agentic-ai-engineer" />
      <section aria-labelledby="shared" className="px-4 py-16 @3xl:px-6">
        <h2 id="shared" className="font-strata text-3xl leading-[1.05] @3xl:text-5xl">Steps the roads share</h2>
        <p className="mt-3 max-w-[60ch] text-[0.9375rem] text-muted-foreground">Press the ones you know. They count on every road, and the map above shows how far along you are. Saved on this device.</p>
        <SharedSkills steps={shared} roads={roadmaps.length} />
      </section>
    </>
  );
}

export function RoadmapPage({ roadmap }: { roadmap: Roadmap }) {
  return (
    <article>
      <header className="px-4 pt-8 pb-3 @3xl:px-6 @3xl:pt-12">
        <p className="text-sm text-muted-foreground"><TextLink href="/explore/roadmaps">Roadmaps</TextLink></p>
        <h1 className="font-strata mt-3 max-w-[16ch] text-[2.75rem] leading-[0.94] @3xl:text-[clamp(4rem,8cqi,7rem)]" style={{ fontStretch: "100%" }}>{roadmap.title}</h1>
      </header>
      <RoadmapRoad roadmap={roadmap} />
      <section aria-labelledby="arrive" style={stratum(1)} className="stratum px-4 pt-4 pb-16 @3xl:px-6">
        <h2 id="arrive" className="font-strata text-6xl leading-[0.9] @3xl:text-[clamp(6rem,15cqi,13rem)]" style={pressure(1)}>Now apply</h2>
        <h3 className="mt-14 text-[1.0625rem] font-semibold">The shortest way on from here</h3>
        <ul className="mt-3 max-w-4xl">
          {nearest(roadmap).map(({ roadmap: next, left }) => (
            <li key={next.id} className="border-t border-[var(--depth-ink)]/25">
              <Link href={`/explore/roadmaps/${next.id}`} className="group flex items-baseline justify-between gap-6 rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="font-strata text-2xl leading-tight decoration-2 underline-offset-4 group-hover:underline">{next.title}</span>
                <span className="shrink-0 text-[0.9375rem]">{left} more steps</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
