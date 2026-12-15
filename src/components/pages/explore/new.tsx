import Link from "next/link";

import { ToolLink, TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { updates } from "@/lib/explore/content";
import { anchorOf, formatDay, UPDATE_KINDS } from "@/lib/explore/format";
import type { Update } from "@/lib/explore/types";
import { cn } from "@/lib/utils";

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/** What changed, month by month; `kind` keeps one sort of change. */
export function NewPage({ kind }: { kind: string }) {
  const shown = updates.filter((update) => !kind || update.kind === kind);
  const months = [...Map.groupBy(shown, (update) => update.date.slice(0, 7))];
  return (
    <>
      <PageIntro title="What's new">
        {updates.length} changes worth knowing, newest first, each with why it matters and where we read it. “Announced” means we have only the maker&apos;s word for it.
      </PageIntro>
      <nav aria-label="Kind of change" className="mb-6 flex flex-wrap gap-1 px-4 @3xl:px-6">
        {[["", "Everything"], ...Object.entries(UPDATE_KINDS)].map(([id, label]) => (
          <Link
            key={id}
            href={id ? `/explore/new?kind=${id}` : "/explore/new"}
            aria-current={id === kind ? "page" : undefined}
            className={cn("rounded-md px-3 py-2 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", id === kind && "bg-accent font-medium text-accent-foreground")}
          >
            {label}
          </Link>
        ))}
      </nav>
      {months.map(([month, list]) => (
        <section key={month} aria-labelledby={`month-${month}`} className="border-t border-border px-4 py-9 @3xl:px-6 @4xl:grid @4xl:grid-cols-[14rem_minmax(0,1fr)] @4xl:gap-8">
          <h2 id={`month-${month}`} className="font-strata mb-6 text-2xl leading-tight @4xl:sticky @4xl:top-20 @4xl:mb-0 @4xl:self-start">{formatDay(month)}</h2>
          <ol className="space-y-9">{list.map((update) => <Change key={update.title} update={update} />)}</ol>
        </section>
      ))}
      {shown.length === 0 && <p className="px-4 pb-16 text-muted-foreground @3xl:px-6">Nothing of this kind. <TextLink href="/explore/new">See everything</TextLink>.</p>}
    </>
  );
}

function Change({ update }: { update: Update }) {
  return (
    <li id={anchorOf(update.title)} className="grid scroll-mt-20 grid-cols-[2.75rem_minmax(0,1fr)] gap-4 rounded-md target:bg-accent">
      <Logo file={update.logo} name={update.title} size={44} />
      <div className="max-w-[68ch]">
        <p className="text-[0.8125rem] text-muted-foreground">{formatDay(update.date)}, {update.status === "announced" ? "announced" : "confirmed by others"}</p>
        <h3 className="mt-0.5 text-[1.0625rem] font-semibold">{update.title}</h3>
        <p className="mt-1 text-[0.9375rem] leading-relaxed">{update.summary}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed"><span className="font-semibold">Why it matters:</span> {update.why}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
          {update.tools.map((id) => <ToolLink key={id} id={id} />)}
          {update.topics.map((id) => <TopicLink key={id} id={id} />)}
        </div>
        <p className="mt-2 text-[0.8125rem] text-muted-foreground">
          {update.sources.length > 1 ? "Sources: " : "Source: "}
          {update.sources.map((url, i) => <span key={url}>{i > 0 && ", "}<TextLink external href={url}>{hostOf(url)}</TextLink></span>)}
        </p>
      </div>
    </li>
  );
}
