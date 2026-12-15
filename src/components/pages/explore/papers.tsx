import { TopicLink } from "@/components/explore/links";
import { PapersFilters } from "@/components/explore/papers-filters";
import { authorsOf, PageIntro, TextLink } from "@/components/explore/parts";
import { papers, subjects, topicsOfPaper } from "@/lib/explore/content";
import { formatDay } from "@/lib/explore/format";

const PAGE_SIZE = 60;
const years = [...new Set(papers.map((paper) => paper.published.slice(0, 4)))];

/** Every paper the site rests on. We link to them and never host a copy. */
export function PapersPage({ params }: { params: Record<string, string> }) {
  const { q = "", subject = "", year = "", sort = "" } = params;
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = papers.filter(
    (paper) =>
      (!subject || paper.subject === subject) &&
      (!year || paper.published.startsWith(year)) &&
      words.every((word) => `${paper.title} ${paper.authors.join(" ")} ${paper.id}`.toLowerCase().includes(word)),
  );
  if (sort === "oldest") found.reverse();
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, Math.trunc(Number(params.page)) || 1), pages);
  const shown = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const hrefOf = (to: number) => {
    const query = new URLSearchParams(Object.entries({ q, subject, year, sort, page: to > 1 ? String(to) : "" }).filter(([, value]) => value));
    return `/explore/papers${query.size ? `?${query}` : ""}`;
  };
  return (
    <>
      <PageIntro title="Papers">
        {papers.length} papers behind the topics, from {years.at(-1)} to {years[0]}. Each link opens the original, and the topics under it explain what it found.
      </PageIntro>
      <PapersFilters subjects={subjects} years={years} summary={`${found.length} of ${papers.length} papers`} />
      <ol className="px-4 @3xl:px-6">
        {shown.map((paper) => (
          <li key={paper.id} className="grid gap-x-8 gap-y-1.5 border-t border-border-soft py-4 @4xl:grid-cols-[8.5rem_minmax(0,1.6fr)_minmax(0,1fr)]">
            <p className="text-[0.8125rem] text-muted-foreground @4xl:pt-0.5">{formatDay(paper.published)}</p>
            <div>
              <h2 className="text-[1.0625rem] leading-snug font-semibold"><TextLink external href={paper.url}>{paper.title}</TextLink></h2>
              <p className="mt-1 text-[0.8125rem] text-muted-foreground">{authorsOf(paper.authors, 4)}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-x-4 gap-y-1 text-sm">
              {topicsOfPaper(paper.id).map((id) => <li key={id}><TopicLink id={id} /></li>)}
            </ul>
          </li>
        ))}
      </ol>
      {shown.length === 0 && <p className="px-4 text-muted-foreground @3xl:px-6">No paper matches. Try a shorter word, or clear a filter.</p>}
      <nav aria-label="Pages" className="flex items-center justify-between gap-4 px-4 pt-6 pb-16 text-[0.9375rem] @3xl:px-6">
        {page > 1 ? <TextLink href={hrefOf(page - 1)}>Previous {PAGE_SIZE}</TextLink> : <span />}
        {pages > 1 && <span className="text-sm text-muted-foreground">Page {page} of {pages}</span>}
        {page < pages ? <TextLink href={hrefOf(page + 1)}>Next {Math.min(PAGE_SIZE, found.length - page * PAGE_SIZE)}</TextLink> : <span />}
      </nav>
    </>
  );
}
