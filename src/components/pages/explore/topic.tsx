import { DepthView } from "@/components/explore/depth-view";
import { ExploreMarkdown } from "@/components/explore/explore-markdown";
import { ModelLink, TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { authorsOf, TextLink } from "@/components/explore/parts";
import { ReadToggle } from "@/components/explore/path-progress";
import { domainById, paperById, paths, toolsForTopic, topics } from "@/lib/explore/content";
import type { Depth, Topic, TopicBody } from "@/lib/explore/types";
import Link from "next/link";

const prose = (text: string) => <div className="explore-prose"><ExploreMarkdown>{text}</ExploreMarkdown></div>;

export function TopicPage({ topic, body }: { topic: Topic; body: TopicBody }) {
  const leadsTo = topics.filter((other) => other.written && other.prerequisites.includes(topic.id));
  const tools = toolsForTopic(topic.id, 12);
  const onPaths = paths.filter((path) => path.topics.includes(topic.id));
  const cited = new Set(body.cites);
  const further = topic.papers.filter((id) => !cited.has(id));
  const sections: Partial<Record<Depth, React.ReactNode>> = { plain: prose(body.plain), how: prose(body.how), ...(body.maths && { maths: prose(body.maths) }) };

  return (
    <article>
      <header className="px-4 pt-8 pb-10 @3xl:px-6 @3xl:pt-12">
        <p className="text-sm text-muted-foreground">
          <TextLink href="/explore/topics">Topics</TextLink> in {domainById.get(topic.domain)!.title}
        </p>
        <h1 className="font-strata mt-3 max-w-[18ch] text-[clamp(2.2rem,6cqi,4.75rem)] leading-[0.98]" style={{ fontStretch: "112%" }}>{topic.title}</h1>
        <p className="mt-5 max-w-[56ch] font-serif text-xl leading-relaxed">{topic.summary}</p>
        {topic.prerequisites.length > 0 && (
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <span className="text-muted-foreground">It helps to know:</span>
            {topic.prerequisites.map((id) => <TopicLink key={id} id={id} />)}
          </p>
        )}
        <p className="mt-5 inline-block rounded-md bg-warning-soft px-3 py-2 text-sm">
          Drafted with AI. A person has not reviewed it yet, so check the sources below before you rely on it.
        </p>
      </header>

      <DepthView minutes={body.minutes} sections={sections} />

      <section aria-label="Your progress" className="flex flex-wrap items-center gap-x-10 gap-y-4 border-b border-border px-4 py-6 @3xl:px-6">
        <ReadToggle id={topic.id} />
        {onPaths.length > 0 && (
          <ul className="space-y-1.5 text-[0.9375rem]">
            {onPaths.map((path) => {
              const at = path.topics.indexOf(topic.id);
              const next = path.topics[at + 1];
              return (
                <li key={path.id}>
                  <TextLink href={`/explore/paths/${path.id}`}>{path.title}</TextLink>, {at + 1} of {path.topics.length}.{" "}
                  {next ? <>Next: <TopicLink id={next} /></> : "The last one."}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="grid grid-cols-1 gap-x-12 gap-y-14 px-4 py-16 @3xl:px-6 @4xl:grid-cols-2">
        <section aria-labelledby="wrong">
          <h2 id="wrong" className="font-strata text-2xl">What people get wrong</h2>
          <p className="mt-4 border-l-[3px] border-highlight pl-4 font-serif text-lg leading-relaxed">“{body.wrong.claim}”</p>
          <div className="explore-prose mt-4 !text-base"><ExploreMarkdown>{body.wrong.answer}</ExploreMarkdown></div>
        </section>

        {(leadsTo.length > 0 || topic.models.length > 0) && (
          <section aria-labelledby="next">
            <h2 id="next" className="font-strata text-2xl">Where to go from here</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              {leadsTo.map((other) => (
                <li key={other.id}>
                  <TopicLink id={other.id} className="font-semibold" />
                  <span className="block text-muted-foreground">{other.summary}</span>
                </li>
              ))}
              {topic.models.map((id) => <li key={id}><ModelLink id={id} /></li>)}
            </ul>
          </section>
        )}

        {tools.length > 0 && (
          <section aria-labelledby="tools">
            <h2 id="tools" className="font-strata text-2xl">Tools that use it</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1 @2xl:grid-cols-2 @4xl:grid-cols-1 @6xl:grid-cols-2">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <Link href={`/explore/tools/${tool.id}`} prefetch={false} className="flex min-h-12 items-center gap-3 rounded-md py-1.5 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                    <Logo file={tool.logo} name={tool.name} size={32} />
                    <span className="min-w-0">
                      <span className="block truncate text-[0.9375rem] font-medium">{tool.name}</span>
                      <span className="block truncate text-[0.8125rem] text-muted-foreground">{tool.what}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {(body.cites.length > 0 || further.length > 0) && (
          <section aria-labelledby="sources">
            <h2 id="sources" className="font-strata text-2xl">Sources</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[0.9375rem]">
              {[...body.cites, ...further].map((id, i) => {
                const paper = paperById.get(id)!;
                return (
                  <li key={id} id={`source-${i + 1}`} className="scroll-mt-16 rounded-sm pl-1 marker:text-muted-foreground target:bg-accent">
                    <TextLink external href={paper.url}>{paper.title}</TextLink>
                    <span className="block text-[0.8125rem] text-muted-foreground">
                      {authorsOf(paper.authors, 2)}, {paper.published.slice(0, 4)}
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </div>
    </article>
  );
}
