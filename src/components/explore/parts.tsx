import Link from "next/link";

import { cn } from "@/lib/utils";

/** The opening of an index page: its name, and what it holds. */
export function PageIntro({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="px-4 pt-10 pb-8 @3xl:px-6 @3xl:pt-14">
      <h1 className="font-strata text-4xl leading-none @3xl:text-6xl" style={{ fontStretch: "112%" }}>{title}</h1>
      <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{children}</p>
    </header>
  );
}

interface TextLinkProps extends React.ComponentProps<typeof Link> {
  external?: boolean;
}

export function TextLink({ external, className, ...props }: TextLinkProps) {
  return (
    <Link
      {...(external && { target: "_blank", rel: "noreferrer" })}
      prefetch={external ? false : undefined}
      className={cn("rounded-sm underline decoration-current/35 underline-offset-[3px] hover:decoration-current focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", className)}
      {...props}
    />
  );
}

/** Term and value pairs, for the facts of a tool or a model. */
export function Facts({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 @xl:grid-cols-2 @5xl:grid-cols-3">
      {rows.filter(({ value }) => value).map(({ label, value }) => (
        <div key={label} className="border-l-[3px] border-[var(--depth-3)] pl-3.5">
          <dt className="text-[0.8125rem] text-muted-foreground">{label}</dt>
          <dd className="mt-0.5 text-[0.9375rem] leading-normal [overflow-wrap:anywhere]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** "Ashish Vaswani, Noam Shazeer and others". */
export function authorsOf(authors: string[], most: number): string {
  const names = authors.filter((name) => name !== "et al.");
  const more = names.length > most || names.length < authors.length;
  return names.slice(0, most).join(", ") + (more ? " and others" : "");
}
