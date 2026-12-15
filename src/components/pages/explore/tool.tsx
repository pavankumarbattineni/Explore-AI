import Link from "next/link";

import { ToolLink, TopicLink } from "@/components/explore/links";
import { Logo } from "@/components/explore/logo";
import { Facts, TextLink } from "@/components/explore/parts";
import { assistants, categoryById, tools, toolsCheckedAt } from "@/lib/explore/content";
import { formatDay, OPENNESS_LABELS, OPENNESS_MEANING, STATUS_LABELS } from "@/lib/explore/format";
import type { Tool } from "@/lib/explore/types";

export function ToolPage({ tool }: { tool: Tool }) {
  const category = categoryById.get(tool.category)!;
  const others = tools.filter((other) => other.category === tool.category && other.id !== tool.id && other.status === "active");
  const assistant = assistants.find((one) => one.tool === tool.id);
  const gone = tool.status !== "active";

  return (
    <article className="px-4 pt-8 pb-16 @3xl:px-6 @3xl:pt-12">
      <p className="text-sm text-muted-foreground">
        <TextLink href="/explore/tools">Tools</TextLink> in <TextLink href={`/explore/tools?category=${category.id}`}>{category.title}</TextLink>
      </p>
      <header className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Logo file={tool.logo} name={tool.name} size={88} />
        <div className="min-w-0">
          <h1 className="font-strata text-4xl leading-none [overflow-wrap:anywhere] @3xl:text-6xl" style={{ fontStretch: "112%" }}>{tool.name}</h1>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">by {tool.maker}</p>
        </div>
      </header>
      <p className="mt-7 max-w-[56ch] font-serif text-xl leading-relaxed">{tool.what}.</p>

      {assistant && <p className="mt-3 text-[0.9375rem]"><TextLink href={`/explore/assistants/${assistant.id}`}>See what {assistant.name} can do now</TextLink></p>}

      {(gone || tool.statusNote) && (
        <div className={`mt-6 max-w-3xl rounded-md px-4 py-3 text-[0.9375rem] leading-relaxed ${gone ? "bg-warning-soft" : "bg-muted"}`}>
          {gone && <p className="font-semibold">{STATUS_LABELS[tool.status]}</p>}
          {tool.statusNote && <p>{tool.statusNote} {tool.statusSource && <TextLink external href={tool.statusSource}>Source</TextLink>}</p>}
          {tool.successor && <p className="mt-1">Look at <ToolLink id={tool.successor} /> instead.</p>}
        </div>
      )}

      <div className="mt-10">
        <Facts
          rows={[
            { label: "Status", value: `${STATUS_LABELS[tool.status]}, checked ${formatDay(toolsCheckedAt)}` },
            { label: "Licence", value: <>{OPENNESS_LABELS[tool.openness]}{tool.license && ` (${tool.license})`}<span className="block text-[0.8125rem] text-muted-foreground">{OPENNESS_MEANING[tool.openness]}</span></> },
            { label: "Website", value: tool.website && <TextLink external href={tool.website}>{new URL(tool.website).hostname.replace(/^www\./, "")}</TextLink> },
            { label: "Code", value: tool.repo && <TextLink external href={`https://github.com/${tool.repo}`}>{tool.repo}</TextLink> },
            { label: "Ideas behind it", value: tool.topics.length > 0 && <span className="flex flex-col gap-0.5">{tool.topics.map((id) => <TopicLink key={id} id={id} />)}</span> },
          ]}
        />
      </div>

      {others.length > 0 && (
        <section aria-labelledby="others" className="mt-14">
          <h2 id="others" className="font-strata text-2xl">Others of the same kind</h2>
          <p className="mt-1 max-w-[62ch] text-sm text-muted-foreground">{category.summary}. Being listed is not a recommendation.</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
            {others.map((other) => (
              <li key={other.id}>
                <Link href={`/explore/tools/${other.id}`} prefetch={false} title={other.what} className="flex min-h-10 items-center gap-2.5 rounded-md text-[0.9375rem] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
                  <Logo file={other.logo} name={other.name} size={30} />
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
