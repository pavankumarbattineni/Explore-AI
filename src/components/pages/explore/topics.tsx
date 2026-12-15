import Link from "next/link";

import { PageIntro, TextLink } from "@/components/explore/parts";
import { domains, topics, writtenTopics } from "@/lib/explore/content";

export function TopicsPage() {
  const planned = topics.length - writtenTopics.length;
  return (
    <>
      <PageIntro title="Topics">
        {writtenTopics.length} topics in {domains.length} subjects. Each starts in plain words, goes on to how it works, and ends in maths where there is something to derive.
        {planned > 0 && ` Another ${planned} are planned and shown in grey.`}
        {" "}Not sure where to start? Follow a <TextLink href="/explore/paths">learning path</TextLink>, or see <TextLink href="/explore/topics/map">what rests on what</TextLink>.
      </PageIntro>
      <nav aria-label="Subjects" className="px-4 pb-10 @3xl:px-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
          {domains.map(({ id, title }) => <li key={id}><TextLink href={`#${id}`}>{title}</TextLink></li>)}
        </ul>
      </nav>
      <div className="px-4 pb-6 @3xl:px-6">
        {domains.map((domain) => (
          <section key={domain.id} id={domain.id} aria-labelledby={`${domain.id}-title`} className="grid scroll-mt-12 gap-x-10 gap-y-5 border-t border-border py-10 @4xl:grid-cols-[17rem_1fr]">
            <div className="@4xl:sticky @4xl:top-20 @4xl:self-start">
              <h2 id={`${domain.id}-title`} className="font-strata text-2xl leading-tight">{domain.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{domain.summary}</p>
            </div>
            <ul className="grid gap-x-10 @2xl:grid-cols-2">
              {topics.filter((topic) => topic.domain === domain.id).map((topic) => (
                <li key={topic.id} id={topic.id} className="scroll-mt-24 border-b border-border-soft target:bg-accent">
                  {topic.written ? (
                    <Link href={`/explore/topics/${topic.id}`} prefetch={false} className="group block h-full rounded-sm py-3 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="font-semibold decoration-1 underline-offset-4 group-hover:underline">{topic.title}</span>
                      <span className="mt-0.5 block text-sm leading-normal text-muted-foreground">{topic.summary}</span>
                    </Link>
                  ) : (
                    <span className="block py-3 text-muted-foreground">
                      {topic.title}
                      <span className="mt-0.5 block text-sm leading-normal">{topic.summary}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
