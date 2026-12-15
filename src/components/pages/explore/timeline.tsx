import { eraYears } from "@/components/explore/core";
import { PageIntro } from "@/components/explore/parts";
import { TimelineView, type TimelineMilestone } from "@/components/explore/timeline-view";
import { eras, milestones, modelById, paperById, topicById } from "@/lib/explore/content";
import type { Milestone } from "@/lib/explore/types";

/** Keeps only what the browser shows, with the links already resolved. */
function toView({ id, date, title, what, why, enabled, threads, links, logo }: Milestone): TimelineMilestone {
  const model = links.model ? modelById.get(links.model) : undefined;
  const topic = links.topic ? topicById.get(links.topic) : undefined;
  const paper = links.paper ? paperById.get(links.paper) : undefined;
  return {
    id, date, title, what, why, enabled, threads,
    logo: model?.logo ? { file: model.logo, name: model.developer } : (logo ?? null),
    links: [
      ...(topic?.written ? [{ label: `Topic: ${topic.title}`, href: `/explore/topics/${topic.id}` }] : []),
      ...(model ? [{ label: `Model: ${model.name}`, href: `/explore/models/${model.id}` }] : []),
      ...(paper ? [{ label: `Paper: ${paper.title}`, href: paper.url, external: true }] : []),
      ...(links.url ? [{ label: "Source", href: links.url, external: true }] : []),
    ],
  };
}

export function TimelinePage() {
  const view = eras.toReversed().map((era) => ({
    ...era,
    years: eraYears(era),
    milestones: milestones.filter((event) => event.era === era.id).map(toView).toReversed(),
  }));
  return (
    <>
      <PageIntro title="Eighty years, eight layers">
        Today is on top. Scroll down and you dig into the past, until you reach the paper that described a neuron as logic. Open an event to see why it mattered.
      </PageIntro>
      <TimelineView eras={view} />
    </>
  );
}
