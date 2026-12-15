import { catalogue, CATALOGUE_SOURCE, catalogueImported } from "@/lib/explore/catalogue";

/** The whole catalogue as a spreadsheet, with the credit its licence asks for. */
export const dynamic = "force-static";

const COLUMNS = ["id", "name", "developer", "country", "date", "domains", "tasks", "params", "activeParams", "compute", "access", "base", "citations", "confidence", "link"] as const;
const cell = (value: unknown) => {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

export function GET() {
  const source = `Epoch AI, Data on AI models, ${CATALOGUE_SOURCE}, CC BY 4.0, taken on ${catalogueImported} and merged with Explore AI's profiles`;
  const rows = [[...COLUMNS, "source"], ...catalogue.map((model) => [...COLUMNS.map((name) => model[name]), source])];
  // The mark at the start tells Excel that the text is UTF-8.
  return new Response(`﻿${rows.map((row) => row.map(cell).join(",")).join("\r\n")}\r\n`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="explore-ai-models.csv"' },
  });
}
