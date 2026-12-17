import { ComparePicker } from "@/components/explore/compare-picker";
import { Logo } from "@/components/explore/logo";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { catalogueById, searchCatalogue } from "@/lib/explore/catalogue";
import { modelById } from "@/lib/explore/content";
import { ACCESS_LABELS, formatCount, formatDay, formatPower, sentence } from "@/lib/explore/format";
import type { CatalogueModel } from "@/lib/explore/types";
import { cn } from "@/lib/utils";

const MOST = 4;
const CHOICES = 24;
/** Comparisons to start from. */
const EXAMPLES = [
  ["gpt-6.3-astra", "claude-fable-5.2", "gemini-4-carbon"],
  ["deepseek-v4-pro", "kimi-k3", "glm-5"],
  ["gpt-1", "gpt-2", "gpt-3", "gpt-4"],
].filter((ids) => ids.every((id) => catalogueById.has(id)));

const UNKNOWN = "Not known";
const size = (value: number | null | undefined) => (value ? formatCount(value) : UNKNOWN);

/** One line per fact. A profile, where there is one, knows more than the catalogue. */
const ROWS: { label: string; value: (model: CatalogueModel) => string }[] = [
  { label: "Maker", value: (model) => model.developer || UNKNOWN },
  { label: "Country", value: (model) => model.country || UNKNOWN },
  { label: "Released", value: (model) => (model.date ? formatDay(model.date) : UNKNOWN) },
  { label: "Field", value: (model) => model.domains.join(", ") || UNKNOWN },
  { label: "Access", value: (model) => ACCESS_LABELS[model.access] },
  { label: "Parameters", value: (model) => size(modelById.get(model.id)?.params ?? model.params) + (model.params && !modelById.has(model.id) && model.confidence === "Speculative" ? ", a guess" : "") },
  { label: "Active at a time", value: (model) => size(modelById.get(model.id)?.activeParams ?? model.activeParams) },
  { label: "Training compute", value: (model) => (model.compute ? `${formatPower(model.compute)} operations` : UNKNOWN) },
  { label: "Made from", value: (model) => model.base || "None recorded" },
  { label: "Kind", value: (model) => (modelById.has(model.id) ? sentence(modelById.get(model.id)!.category) : "No profile") },
  { label: "Architecture", value: (model) => modelById.get(model.id)?.architecture ?? "No profile" },
  { label: "What was new", value: (model) => modelById.get(model.id)?.significance ?? "No profile" },
  { label: "Where it falls short", value: (model) => modelById.get(model.id)?.limitations ?? "No profile" },
];
const EMPTY = [UNKNOWN, "None recorded", "No profile"];

interface ComparePageProps {
  ids: string;
  q: string;
  only: boolean;
}

/** Two to four models side by side. The address holds the choice, so it can be shared. */
export function ComparePage({ ids, q, only }: ComparePageProps) {
  const chosen = [...new Set(ids.split(","))].flatMap((id) => catalogueById.get(id) ?? []).slice(0, MOST);
  const has = new Set(chosen.map(({ id }) => id));
  const hrefOf = (list: string[], differences = only) => {
    const query = new URLSearchParams({ ...(list.length && { ids: list.join(",") }), ...(differences && { only: "differences" }) });
    return `/explore/models/compare${query.size ? `?${query.toString().replaceAll("%2C", ",")}` : ""}`;
  };
  const found = q.trim() && chosen.length < MOST ? searchCatalogue({ q, domain: "", access: "", year: "", sort: "", page: 1 }).models.filter(({ id }) => !has.has(id)) : [];
  // Models with a profile first: they have the most to compare.
  const choices = found.toSorted((a, b) => Number(modelById.has(b.id)) - Number(modelById.has(a.id))).slice(0, CHOICES);

  const rows = ROWS.map(({ label, value }) => ({ label, values: chosen.map(value) }))
    .filter(({ values }) => values.some((value) => !EMPTY.includes(value)))
    .filter(({ values }) => !only || chosen.length < 2 || new Set(values).size > 1);

  return (
    <>
      <PageIntro title="Compare models">
        Put two to four models side by side. Any of the {catalogueById.size.toLocaleString("en-GB")} on record will do; those with a profile have more to say.
      </PageIntro>

      <section aria-label="Choose models" className="px-4 pb-8 @3xl:px-6">
        {chosen.length < MOST ? (
          <ComparePicker label={chosen.length ? "Add a model" : "Find a model"} />
        ) : (
          <p className="text-sm text-muted-foreground">Four is the most that fits. Remove one to add another.</p>
        )}
        {choices.length > 0 && (
          <ul aria-label="Matches" className="mt-4 grid gap-x-8 @2xl:grid-cols-2 @5xl:grid-cols-3">
            {choices.map((model) => (
              <li key={model.id} className="flex items-center gap-3 border-b border-border-soft py-2">
                <Logo file={model.logo} name={model.developer || model.name} size={32} />
                <span className="min-w-0 flex-1">
                  <TextLink href={hrefOf([...has, model.id])} prefetch={false} scroll={false} className="block truncate font-medium">{model.name}</TextLink>
                  <span className="block truncate text-[0.8125rem] text-muted-foreground">{[model.developer, model.date.slice(0, 4)].filter(Boolean).join(", ")}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {q.trim() && found.length === 0 && chosen.length < MOST && <p className="mt-4 text-sm text-muted-foreground">No model matches. Try a shorter word.</p>}
        {chosen.length < 2 && !q.trim() && (
          <div className="mt-6 text-[0.9375rem]">
            <p className="text-muted-foreground">{chosen.length ? "Add at least one more, or start from one of these:" : "Or start from one of these:"}</p>
            <ul className="mt-2 space-y-2">
              {EXAMPLES.map((list) => <li key={list.join()}><TextLink href={hrefOf(list)}>{list.map((id) => catalogueById.get(id)!.name).join(", ")}</TextLink></li>)}
            </ul>
          </div>
        )}
      </section>

      {chosen.length > 0 && (
        <section aria-label="Comparison" className="pb-16">
          {chosen.length > 1 && (
            <nav aria-label="Rows" className="mb-4 flex gap-1 px-4 @3xl:px-6">
              {[{ label: "Everything", on: false }, { label: "Differences only", on: true }].map(({ label, on }) => (
                <TextLink key={label} href={hrefOf([...has], on)} scroll={false} aria-current={on === only ? "page" : undefined} className={cn("rounded-md px-3 py-2 text-sm text-muted-foreground no-underline hover:text-foreground", on === only && "bg-accent font-medium text-accent-foreground")}>
                  {label}
                </TextLink>
              ))}
            </nav>
          )}
          <div tabIndex={0} role="region" aria-label="Comparison table" className="relative overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
            <table className="w-full table-fixed border-separate border-spacing-0 text-left text-[0.9375rem]" style={{ minWidth: `${8 + chosen.length * 14}rem`, maxWidth: `${12 + chosen.length * 26}rem` }}>
              <caption className="sr-only">Facts about {chosen.map(({ name }) => name).join(", ")}</caption>
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 z-10 w-28 bg-background @3xl:w-44"><span className="sr-only">Fact</span></th>
                  {chosen.map((model) => (
                    <th key={model.id} scope="col" className="px-3 pb-4 align-top font-normal">
                      <Logo file={model.logo} name={model.developer || model.name} size={48} />
                      <TextLink href={`/explore/models/${model.id}`} className="font-strata mt-2.5 block text-xl leading-tight [overflow-wrap:anywhere]">{model.name}</TextLink>
                      <TextLink href={hrefOf([...has].filter((id) => id !== model.id))} scroll={false} aria-label={`Remove ${model.name}`} className="mt-1 inline-block text-[0.8125rem] text-muted-foreground">Remove</TextLink>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ label, values }) => (
                  <tr key={label}>
                    <th scope="row" className="sticky left-0 z-10 border-t border-border-soft bg-background py-3.5 pr-3 pl-4 align-top text-sm font-medium @3xl:pl-6">{label}</th>
                    {values.map((value, i) => (
                      <td key={chosen[i].id} className={cn("border-t border-border-soft px-3 py-3.5 align-top leading-normal [overflow-wrap:anywhere]", EMPTY.includes(value) && "text-muted-foreground")}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {only && rows.length === 0 && <p className="px-4 pt-4 text-muted-foreground @3xl:px-6">On record, these models do not differ.</p>}
          <p className="max-w-[70ch] px-4 pt-6 text-[0.8125rem] leading-relaxed text-muted-foreground @3xl:px-6">
            “Not known” means the maker did not publish it or our sources do not record it. We leave benchmark scores out, because makers measure them in different ways. <TextLink href="/explore/topics/llm-evaluation">How models are measured</TextLink>
          </p>
        </section>
      )}
    </>
  );
}
