import Link from "next/link";

import { milestones, modelById } from "@/lib/explore/content";
import { cn } from "@/lib/utils";
import type { Era } from "@/lib/explore/types";
import { Logo } from "./logo";
import { pressure, stratum } from "./strata";

export const eraYears = ({ from, to }: Era) => (from === null ? `to ${to}` : to === null ? `${from} to now` : `${from} to ${to}`);

/** Logos of the models that mark an era, each maker once. */
function eraLogos(era: string): { file: string; name: string }[] {
  const found = new Map<string, string>();
  for (const { era: at, links } of milestones) {
    const model = at === era && links.model ? modelById.get(links.model) : undefined;
    if (model?.logo && !found.has(model.logo)) found.set(model.logo, model.developer);
  }
  return [...found].map(([file, name]) => ({ file, name }));
}

/**
 * The core sample: eight eras of AI as layers, today on top. A layer is as
 * thick as the number of models recorded for it (square root, with a minimum),
 * and its name narrows with depth.
 */
export function Core({ eras, className, tall = false }: { eras: Era[]; className?: string; tall?: boolean }) {
  return (
    <ol className={cn("flex flex-col overflow-hidden", className)} aria-label="Eras of AI, newest first">
      {eras.toReversed().map((era, i) => (
        <li key={era.id} className="stratum-settle flex border-b border-black/10 last:border-0" style={{ "--i": i, flexGrow: Math.sqrt(era.models) } as React.CSSProperties}>
          <Link
            href={`/explore/timeline#${era.id}`}
            className={cn(
              "stratum group flex w-full items-center justify-between gap-4 px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset @3xl:px-6",
              tall ? "min-h-11 py-1.5" : "min-h-11 py-2",
            )}
            style={stratum(i + 1)}
          >
            <span className="min-w-0">
              <span className={cn("font-strata block decoration-2 underline-offset-4 group-hover:underline", tall ? "text-[clamp(1.1rem,2.6cqi,2rem)]" : "text-lg", "leading-[1.05]")} style={pressure(i + 1)}>
                {era.title}
              </span>
              <span className="block text-[0.8125rem] leading-snug">{eraYears(era)}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              {eraLogos(era.id).slice(0, 5).map((logo) => <Logo key={logo.file} {...logo} size={26} />)}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
