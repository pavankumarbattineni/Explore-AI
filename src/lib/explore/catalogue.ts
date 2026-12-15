import "server-only";

import catalogueJson from "../../../content/explore/data/catalogue.json";
import type { CatalogueModel } from "./types";

/**
 * Every model we have a record of: Epoch AI's "Data on AI models" (CC BY 4.0),
 * merged with our own profiles. Newest first, undated ones last. Server only:
 * the browser gets one page of it at a time.
 */
export const catalogue = (catalogueJson.rows as unknown[][]).map(
  (row) => Object.fromEntries(catalogueJson.columns.map((name, i) => [name, row[i]])) as unknown as CatalogueModel,
);
export const catalogueImported = catalogueJson.imported;
export const CATALOGUE_SOURCE = "https://epoch.ai/data/ai-models";

export const catalogueById = new Map(catalogue.map((model) => [model.id, model]));

const byName = Map.groupBy(catalogue, (model) => model.name.toLowerCase());
/** The record of the model this one was made from, when the name fits exactly one. */
export function baseOf(model: CatalogueModel): CatalogueModel | null {
  const matches = model.base ? byName.get(model.base.toLowerCase()) : undefined;
  return matches?.length === 1 && matches[0] !== model ? matches[0] : null;
}

const count = (values: string[]) => {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
};
/** Subjects and years that occur, for the filters. */
export const catalogueDomains = [...count(catalogue.flatMap((model) => model.domains))].sort((a, b) => b[1] - a[1]).map(([id]) => id);
export const catalogueYears = [...new Set(catalogue.map((model) => model.date.slice(0, 4)).filter(Boolean))];

export const PAGE_SIZE = 100;
export interface CatalogueQuery {
  q: string;
  domain: string;
  access: string;
  year: string;
  sort: string;
  page: number;
}

const bySize = (value: (model: CatalogueModel) => number | null) => (a: CatalogueModel, b: CatalogueModel) => (value(b) ?? -1) - (value(a) ?? -1);
const ORDERS: Record<string, (a: CatalogueModel, b: CatalogueModel) => number> = {
  oldest: (a, b) => (a.date || "9999").localeCompare(b.date || "9999"),
  params: bySize((model) => model.params),
  compute: bySize((model) => model.compute),
  citations: bySize((model) => model.citations),
  name: (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base", numeric: true }),
};

/** One page of the matches. */
export function searchCatalogue({ q, domain, access, year, sort, page }: CatalogueQuery) {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = catalogue.filter(
    (model) =>
      (!domain || model.domains.includes(domain)) &&
      (!access || model.access === access) &&
      (!year || model.date.startsWith(year)) &&
      (!words.length || words.every((word) => `${model.name} ${model.developer} ${model.country}`.toLowerCase().includes(word))),
  );
  const order = ORDERS[sort];
  if (order) found.sort(order);
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  return { total: found.length, pages, page: current, models: found.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE) };
}
