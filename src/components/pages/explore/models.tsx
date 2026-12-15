import Link from "next/link";

import { CatalogueFilters } from "@/components/explore/catalogue-filters";
import { Logo } from "@/components/explore/logo";
import { ModelsView } from "@/components/explore/models-view";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { catalogue, CATALOGUE_SOURCE, catalogueDomains, catalogueImported, catalogueYears, PAGE_SIZE, searchCatalogue } from "@/lib/explore/catalogue";
import { modelById, models } from "@/lib/explore/content";
import { ACCESS_LABELS, formatCount, formatDay } from "@/lib/explore/format";
import { cn } from "@/lib/utils";

const ENTRIES = models.map(({ id, name, developer, date, category, access, significance, logo }) => ({ id, name, developer, date, category, access, significance, logo }));
const number = (value: number) => value.toLocaleString("en-GB");

/** The whole catalogue, or only the models with a written profile (?view=profiles). */
export function ModelsPage({ params }: { params: Record<string, string> }) {
  const profiles = params.view === "profiles";
  return (
    <>
      <PageIntro title="Models">
        {number(catalogue.length)} models, from {catalogueYears.at(-1)} to {formatDay(catalogue[0].date)}. The {models.length} that changed the field most have a profile: what was new, and where each falls short.
      </PageIntro>
      <nav aria-label="Which models" className="mb-5 flex flex-wrap gap-1 px-4 @3xl:px-6">
        {[
          { label: `All ${number(catalogue.length)}`, href: "/explore/models", current: !profiles },
          { label: `${models.length} with a profile`, href: "/explore/models?view=profiles", current: profiles },
          { label: "Families", href: "/explore/models/families", current: false },
          { label: "Compare", href: "/explore/models/compare", current: false },
        ].map(({ label, href, current }) => (
          <Link key={href} href={href} aria-current={current ? "page" : undefined} className={cn("rounded-md px-3 py-2 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", current && "bg-accent font-medium text-accent-foreground")}>
            {label}
          </Link>
        ))}
      </nav>
      {profiles ? <ModelsView models={ENTRIES} /> : <Catalogue params={params} />}
    </>
  );
}

const CELL = "border-t border-border-soft px-3 py-3 align-middle";

function Catalogue({ params }: { params: Record<string, string> }) {
  const { q = "", domain = "", access = "", year = "", sort = "" } = params;
  const { total, pages, page, models: shown } = searchCatalogue({ q, domain, access, year, sort, page: Number(params.page) || 1 });
  const first = (page - 1) * PAGE_SIZE + 1;
  const hrefOf = (to: number) => {
    const query = new URLSearchParams(Object.entries({ q, domain, access, year, sort, page: to > 1 ? String(to) : "" }).filter(([, value]) => value));
    return `/explore/models${query.size ? `?${query}` : ""}`;
  };
  return (
    <>
      <CatalogueFilters
        domains={catalogueDomains}
        years={catalogueYears}
        summary={total === 0 ? "No matches" : `${number(first)} to ${number(first + shown.length - 1)} of ${number(total)} models`}
      />
      {total === 0 ? (
        <p className="px-4 pb-16 text-muted-foreground @3xl:px-6">No model matches. Try a shorter word, or clear a filter.</p>
      ) : (
        <div className="px-1 @3xl:px-3">
          <table className="w-full table-fixed border-collapse text-left text-sm">
            <caption className="sr-only">Models, with maker, release date, field, size and access</caption>
            <thead className="text-[0.8125rem] text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2 font-normal @3xl:w-[40%]">Model</th>
                <th scope="col" className="hidden px-3 py-2 font-normal @3xl:table-cell">Released</th>
                <th scope="col" className="hidden px-3 py-2 font-normal @5xl:table-cell">Field</th>
                <th scope="col" className="w-24 px-3 py-2 text-right font-normal @3xl:w-32">Parameters</th>
                <th scope="col" className="hidden px-3 py-2 font-normal @3xl:table-cell">Access</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((model) => (
                <tr key={model.id}>
                  <td className={CELL}>
                    <Link href={`/explore/models/${model.id}`} prefetch={false} className="group flex items-center gap-3.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <Logo file={model.logo} name={model.developer || model.name} size={36} />
                      <span className="min-w-0 [overflow-wrap:anywhere]">
                        <span className="text-[0.9375rem] font-semibold underline-offset-4 group-hover:underline">{model.name}</span>
                        {modelById.has(model.id) && <span className="ml-2 rounded bg-accent px-1.5 py-0.5 text-xs whitespace-nowrap text-accent-foreground">Profile</span>}
                        <span className="line-clamp-2 text-[0.8125rem] text-muted-foreground">{model.developer || "Maker not recorded"}</span>
                        <span className="block text-[0.8125rem] text-muted-foreground @3xl:hidden">{model.date ? formatDay(model.date) : "No date"}. {ACCESS_LABELS[model.access]}</span>
                      </span>
                    </Link>
                  </td>
                  <td className={cn(CELL, "hidden @3xl:table-cell")}>{model.date ? formatDay(model.date) : "Not recorded"}</td>
                  <td className={cn(CELL, "hidden @5xl:table-cell")}>{model.domains.slice(0, 3).join(", ")}{model.domains.length > 3 && ` and ${model.domains.length - 3} more`}</td>
                  <td className={cn(CELL, "text-right tabular-nums")}>{model.params ? <>{formatCount(model.params)}{model.confidence === "Speculative" && <span className="block text-[0.8125rem] text-muted-foreground">a guess</span>}</> : <span className="text-muted-foreground">Not known</span>}</td>
                  <td className={cn(CELL, "hidden @3xl:table-cell")}>{ACCESS_LABELS[model.access]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-between gap-4 px-4 pt-6 text-[0.9375rem] @3xl:px-6">
          {page > 1 ? <TextLink href={hrefOf(page - 1)}>Previous {PAGE_SIZE}</TextLink> : <span />}
          <span className="text-sm text-muted-foreground">Page {page} of {pages}</span>
          {page < pages ? <TextLink href={hrefOf(page + 1)}>Next {Math.min(PAGE_SIZE, total - page * PAGE_SIZE)}</TextLink> : <span />}
        </nav>
      )}
      <p className="max-w-[75ch] px-4 pt-8 pb-16 text-[0.8125rem] leading-relaxed text-muted-foreground @3xl:px-6">
        Facts from Epoch AI, <TextLink external href={CATALOGUE_SOURCE}>Data on AI models</TextLink>, under <TextLink external href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</TextLink>, taken on {formatDay(catalogueImported)} and merged with our profiles. No list holds every model: people publish copies and fine-tuned versions every day, and <TextLink external href="https://huggingface.co/models">Hugging Face</TextLink> is the place to look for those. <a href="/explore/models/catalogue.csv" download className="rounded-sm underline decoration-current/35 underline-offset-[3px] outline-none hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring">Download this list as CSV</a>
      </p>
    </>
  );
}
