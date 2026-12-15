import Link from "next/link";

import { PageIntro, TextLink } from "@/components/explore/parts";
import { PathStatus, PathSteps } from "@/components/explore/path-progress";
import { paths, readingTime, topicById } from "@/lib/explore/content";
import { formatMinutes } from "@/lib/explore/format";
import type { LearningPath } from "@/lib/explore/types";

const timeOf = (path: LearningPath) => formatMinutes(path.topics.reduce((sum, id) => sum + readingTime(id), 0));

export function PathsPage() {
  return (
    <>
      <PageIntro title="Learning paths">
        {paths.length} ways through the topics, each for one kind of reader and in the order that works. Times are for the plain words and how it works, without the maths.
      </PageIntro>
      <ul className="px-4 pb-14 @3xl:px-6">
        {paths.map((path) => (
          <li key={path.id} className="border-t border-border">
            <Link href={`/explore/paths/${path.id}`} className="group grid gap-x-10 gap-y-2 rounded-sm py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
              <span>
                <span className="font-strata block text-2xl leading-tight decoration-2 underline-offset-4 group-hover:underline">{path.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{path.topics.length} topics, {timeOf(path)}</span>
                <PathStatus topics={path.topics} />
              </span>
              <span className="max-w-[62ch] text-[0.9375rem] leading-relaxed">
                <span className="block"><span className="font-semibold">For:</span> {path.audience}</span>
                <span className="block"><span className="font-semibold">Afterwards you can:</span> {path.outcome[0].toLowerCase() + path.outcome.slice(1)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function PathPage({ path }: { path: LearningPath }) {
  const steps = path.topics.map((id) => {
    const { title, summary } = topicById.get(id)!;
    return { id, title, summary, minutes: readingTime(id) };
  });
  return (
    <article>
      <header className="px-4 pt-8 pb-9 @3xl:px-6 @3xl:pt-12">
        <p className="text-sm text-muted-foreground"><TextLink href="/explore/paths">Learning paths</TextLink></p>
        <h1 className="font-strata mt-3 text-4xl leading-none @3xl:text-6xl" style={{ fontStretch: "112%" }}>{path.title}</h1>
        <p className="mt-5 max-w-[56ch] font-serif text-xl leading-relaxed">Afterwards you can {path.outcome[0].toLowerCase() + path.outcome.slice(1)}.</p>
        <p className="mt-3 text-[0.9375rem] text-muted-foreground">For: {path.audience}. {path.topics.length} topics, {timeOf(path)} without the maths.</p>
      </header>
      <PathSteps steps={steps} />
    </article>
  );
}
