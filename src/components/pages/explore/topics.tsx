import Link from "next/link";

import { PageIntro } from "@/components/explore/parts";
import { domains, topics, writtenTopics } from "@/lib/explore/content";

export function TopicsPage() {
  return (
    <>
      <PageIntro title="Topics">
        {writtenTopics.length} are ready to read, each in plain words, in detail and in maths. The other {topics.length - writtenTopics.length} are planned and listed below, so you can see where this is going.
      </PageIntro>
      <section aria-labelledby="ready" className="bg-[var(--depth-2)] px-4 py-10 text-[var(--depth-ink)] @3xl:px-6">
        <h2 id="ready" className="font-strata text-2xl">Ready to read</h2>
        <ul className="mt-4 grid gap-x-12 @3xl:grid-cols-2">
          {writtenTopics.map((topic) => (
            <li key={topic.id} className="border-t border-black/15">
              <Link href={`/explore/topics/${topic.id}`} className="group block h-full rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span className="text-[1.0625rem] font-semibold decoration-1 underline-offset-4 group-hover:underline">{topic.title}</span>
                <span className="mt-0.5 block text-[0.9375rem] leading-normal">{topic.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="px-4 py-6 @3xl:px-6">
        {domains.map((domain) => {
          const list = topics.filter((topic) => topic.domain === domain.id);
          return (
            <section key={domain.id} aria-labelledby={domain.id} className="grid gap-x-10 gap-y-5 border-b border-border py-10 last:border-0 @4xl:grid-cols-[17rem_1fr]">
              <div>
                <h2 id={domain.id} className="font-strata text-2xl leading-tight">{domain.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{domain.summary}</p>
              </div>
              <ul className="gap-x-10 @2xl:columns-2">
                {list.map((topic) => (
                  <li key={topic.id} id={topic.id} title={topic.written ? undefined : topic.summary} className="scroll-mt-24 break-inside-avoid py-1 text-[0.9375rem] target:rounded-sm target:bg-accent">
                    {topic.written ? (
                      <Link href={`/explore/topics/${topic.id}`} className="rounded-sm font-semibold underline decoration-sage-text/50 underline-offset-[3px] hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">{topic.title}</Link>
                    ) : (
                      <span className="text-muted-foreground">{topic.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
