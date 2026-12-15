import Link from "next/link";

import { Logo } from "@/components/explore/logo";
import { Facts, TextLink } from "@/components/explore/parts";
import { baseOf, catalogue, CATALOGUE_SOURCE, catalogueImported } from "@/lib/explore/catalogue";
import { ACCESS_LABELS, formatCount, formatDay, formatPower } from "@/lib/explore/format";
import type { CatalogueModel } from "@/lib/explore/types";

const CONFIDENCE: Record<string, string> = {
  Confident: "Epoch AI is confident in the size and compute figures",
  Likely: "Epoch AI finds the size and compute figures likely",
  Speculative: "The size and compute figures are guesses, says Epoch AI",
};

/** A model without a written profile: what the source records, and nothing more. */
export function CatalogueModelPage({ model }: { model: CatalogueModel }) {
  const base = baseOf(model);
  const others = model.developer ? catalogue.filter((other) => other.developer === model.developer && other.id !== model.id).slice(0, 12) : [];
  const figures = model.params !== null || model.compute !== null;

  return (
    <article className="px-4 pt-8 pb-16 @3xl:px-6 @3xl:pt-12">
      <p className="text-sm text-muted-foreground">
        <TextLink href="/explore/models">Models</TextLink>
        {model.date && <> from <TextLink href={`/explore/models?year=${model.date.slice(0, 4)}`}>{model.date.slice(0, 4)}</TextLink></>}
      </p>
      <header className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Logo file={model.logo} name={model.developer || model.name} size={88} />
        <div className="min-w-0">
          <h1 className={`font-strata leading-none [overflow-wrap:anywhere] ${model.name.length > 32 ? "text-3xl @3xl:text-4xl" : "text-4xl @3xl:text-6xl"}`} style={{ fontStretch: "112%" }}>{model.name}</h1>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">{[model.developer || "Maker not recorded", model.date ? formatDay(model.date) : "date not recorded"].join(", ")}</p>
        </div>
      </header>
      <p className="mt-7 max-w-3xl rounded-md bg-muted px-4 py-3 text-[0.9375rem] leading-relaxed">
        This model has no written profile yet. The facts come from Epoch AI&apos;s <TextLink external href={CATALOGUE_SOURCE}>Data on AI models</TextLink>, taken on {formatDay(catalogueImported)}.
      </p>

      <div className="mt-10">
        <Facts
          rows={[
            { label: "Field", value: model.domains.join(", ") },
            { label: "Made for", value: model.tasks.join(", ") },
            { label: "Parameters", value: model.params ? `${formatCount(model.params)}${model.activeParams ? `, ${formatCount(model.activeParams)} active at a time` : ""}` : "Not recorded" },
            { label: "Training compute", value: model.compute ? `${formatPower(model.compute)} operations` : "Not recorded" },
            { label: "Access", value: ACCESS_LABELS[model.access] },
            { label: "Country", value: model.country },
            { label: "Made from", value: model.base && (base ? <TextLink href={`/explore/models/${base.id}`}>{base.name}</TextLink> : model.base) },
            { label: "Citations", value: model.citations && model.citations.toLocaleString("en-GB") },
            { label: "How sure", value: figures && CONFIDENCE[model.confidence] },
            { label: "Read more", value: model.link && <TextLink external href={model.link}>{new URL(model.link).hostname.replace(/^www\./, "")}</TextLink> },
          ]}
        />
      </div>

      {others.length > 0 && (
        <section aria-labelledby="others" className="mt-14">
          <h2 id="others" className="font-strata text-2xl">Also from {model.developer}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {others.map((other) => (
              <li key={other.id}>
                <Link href={`/explore/models/${other.id}`} prefetch={false} className="flex min-h-10 items-center gap-2.5 rounded-md text-[0.9375rem] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                  <Logo file={other.logo} name={other.developer} size={30} />
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
