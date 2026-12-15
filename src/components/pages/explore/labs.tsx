import Link from "next/link";

import { Interactive } from "@/components/explore/interactive";
import { TopicLink } from "@/components/explore/links";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { pressure, stratum } from "@/components/explore/strata";
import { labGroups, labs, topicById } from "@/lib/explore/content";
import type { Lab } from "@/lib/explore/types";

export function LabsPage() {
  return (
    <>
      <PageIntro title="Labs">
        {labs.length} small instruments, each built to answer one question. They run in your browser, need no account and send nothing anywhere.
      </PageIntro>
      {labGroups.map((group, i) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} style={stratum(i + 2)} className="stratum scroll-mt-12 px-4 py-10 @3xl:px-6 @5xl:grid @5xl:grid-cols-[17rem_minmax(0,1fr)] @5xl:gap-10">
          <h2 id={`${group.id}-title`} className="font-strata mb-5 text-3xl leading-[1.05] @5xl:mb-0" style={pressure(i + 2)}>{group.title}</h2>
          <ul className="grid gap-x-10 @2xl:grid-cols-2">
            {group.labs.map((lab) => (
              <li key={lab.id} className="border-t border-current/30">
                <Link href={`/explore/labs/${lab.id}`} prefetch={false} className="group block h-full rounded-sm py-4 outline-none focus-visible:ring-2 focus-visible:ring-current">
                  <span className="block text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">{lab.question}</span>
                  <span className="mt-1 block text-[0.9375rem] leading-normal">{lab.what}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

export function LabPage({ lab }: { lab: Lab }) {
  const group = labGroups.find((other) => other.labs.includes(lab))!;
  const others = group.labs.filter((other) => other !== lab);
  return (
    <article className="px-4 pt-8 pb-16 @3xl:px-6 @3xl:pt-12">
      <p className="text-sm text-muted-foreground">
        <TextLink href="/explore/labs">Labs</TextLink> in <TextLink href={`/explore/labs#${group.id}`}>{group.title}</TextLink>
      </p>
      <h1 className="font-strata mt-3 max-w-[22ch] text-4xl leading-none @3xl:text-6xl" style={{ fontStretch: "112%" }}>{lab.question}</h1>
      <p className="mt-5 mb-8 max-w-[60ch] text-[1.0625rem] leading-relaxed">{lab.what}</p>
      <div className="max-w-5xl"><Interactive id={lab.id} /></div>
      <div className="mt-12 grid max-w-5xl gap-10 @3xl:grid-cols-2">
        <section aria-labelledby="idea">
          <h2 id="idea" className="font-strata text-xl">The idea behind it</h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed">
            <TopicLink id={lab.topic} className="font-semibold" />
            <span className="block text-muted-foreground">{topicById.get(lab.topic)!.summary}</span>
          </p>
        </section>
        <section aria-labelledby="more">
          <h2 id="more" className="font-strata text-xl">More labs like this</h2>
          <ul className="mt-3 space-y-2 text-[0.9375rem]">
            {others.map((other) => <li key={other.id}><TextLink href={`/explore/labs/${other.id}`}>{other.question}</TextLink></li>)}
          </ul>
        </section>
      </div>
    </article>
  );
}
