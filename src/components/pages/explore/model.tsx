import { ModelLink, TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { Facts, TextLink } from "@/components/explore/parts";
import { milestones, modelById, models, paperById, topics } from "@/lib/explore/content";
import { ACCESS_LABELS, formatCount, formatDay, sentence } from "@/lib/explore/format";
import type { Model } from "@/lib/explore/types";

const ModelList = ({ ids }: { ids: string[] }) => (
  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem]">{ids.map((id) => <li key={id}><ModelLink id={id} /></li>)}</ul>
);

export function ModelPage({ model }: { model: Model }) {
  const before = model.influencedBy.filter((id) => modelById.has(id));
  const after = models.filter((other) => other.influencedBy.includes(model.id)).map(({ id }) => id);
  const related = topics.filter((topic) => topic.written && topic.models.includes(model.id));
  const event = milestones.find(({ links }) => links.model === model.id);

  return (
    <article className="px-4 pt-8 pb-16 @3xl:px-6 @3xl:pt-12">
      <p className="text-sm text-muted-foreground"><TextLink href="/explore/models">Models</TextLink> from <TextLink href={`/explore/models?year=${model.date.slice(0, 4)}`}>{model.date.slice(0, 4)}</TextLink></p>
      <header className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Logo file={model.logo} name={model.developer} size={88} />
        <div className="min-w-0">
          <h1 className="font-strata text-4xl leading-none [overflow-wrap:anywhere] @3xl:text-6xl" style={{ fontStretch: "112%" }}>{model.name}</h1>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">{model.developer}, {formatDay(model.date)}</p>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
            <TextLink href={`/explore/models/compare?ids=${model.id}`}>Compare it</TextLink>
            <TextLink href={`/explore/models/families?pick=${model.id}`}>See its family</TextLink>
          </p>
        </div>
      </header>

      <div className="mt-9 grid gap-x-12 gap-y-7 @3xl:grid-cols-2">
        <section aria-labelledby="new">
          <h2 id="new" className="font-strata text-xl">What was new</h2>
          <p className="mt-2 max-w-[56ch] font-serif text-lg leading-relaxed">{model.significance}.</p>
          {event && <p className="mt-2 text-sm"><TextLink href={`/explore/timeline#${event.id}`}>See it on the timeline</TextLink></p>}
        </section>
        <section aria-labelledby="limits">
          <h2 id="limits" className="font-strata text-xl">Where it falls short</h2>
          <p className="mt-2 max-w-[56ch] font-serif text-lg leading-relaxed">{model.limitations}.</p>
        </section>
      </div>

      <div className="mt-10">
        <Facts
          rows={[
            { label: "Kind", value: sentence(model.category) },
            { label: "Architecture", value: model.architecture },
            { label: "Parameters", value: model.params ? `${formatCount(model.params)}${model.activeParams ? `, ${formatCount(model.activeParams)} active at a time` : ""}` : "Not published" },
            { label: "Access", value: ACCESS_LABELS[model.access] },
            { label: "Country", value: model.country },
            { label: "Read more", value: model.link && <TextLink external href={model.link}>{new URL(model.link).hostname.replace(/^www\./, "")}</TextLink> },
            { label: "Papers", value: model.papers.length > 0 && <span className="flex flex-col gap-1">{model.papers.map((id) => { const paper = paperById.get(id)!; return <TextLink key={id} external href={paper.url}>{paper.title}</TextLink>; })}</span> },
            { label: "Topics", value: related.length > 0 && <span className="flex flex-col gap-1">{related.map(({ id }) => <TopicLink key={id} id={id} />)}</span> },
          ]}
        />
      </div>

      {before.length > 0 && <section aria-labelledby="before" className="mt-12"><h2 id="before" className="font-strata text-xl">Built on</h2><ModelList ids={before} /></section>}
      {after.length > 0 && <section aria-labelledby="after" className="mt-12"><h2 id="after" className="font-strata text-xl">Led to</h2><ModelList ids={after} /></section>}
    </article>
  );
}
