import Link from "next/link";

import { catalogueById } from "@/lib/explore/catalogue";
import { modelById, toolById, topicById } from "@/lib/explore/content";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const LINK = "underline decoration-sage-text/50 underline-offset-[3px] hover:decoration-current focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** A tool or model named in running text, with its own logo. */
export function ToolLink({ id, children }: { id: string; children?: React.ReactNode }) {
  const tool = toolById.get(id)!;
  return <MarkLink href={`/explore/tools/${id}`} logo={tool.logo} name={tool.name}>{children ?? tool.name}</MarkLink>;
}
export function ModelLink({ id, children }: { id: string; children?: React.ReactNode }) {
  // Without a profile, the catalogue has the name and the page.
  const model = modelById.get(id) ?? catalogueById.get(id)!;
  return <MarkLink href={`/explore/models/${id}`} logo={model.logo} name={model.name}>{children ?? model.name}</MarkLink>;
}
const splitFirstWord = (text: string) => {
  const end = text.indexOf(" ");
  return end < 0 ? [text, ""] : [text.slice(0, end), text.slice(end)];
};
function MarkLink({ href, logo, name, children }: { href: string; logo?: string | null; name: string; children: React.ReactNode }) {
  const [first, rest] = typeof children === "string" ? splitFirstWord(children) : [children, null];
  return (
    <Link href={href} prefetch={false} className={LINK}>
      {logo ? (
        // The mark stays on the same line as the first word.
        <>
          <span className="whitespace-nowrap"><Logo file={logo} name={name} size={20} className="mr-1 -translate-y-px" />{first}</span>
          {rest}
        </>
      ) : (
        children
      )}
    </Link>
  );
}

/** A topic that isn't written yet is named, not linked. */
export function TopicLink({ id, children, className }: { id: string; children?: React.ReactNode; className?: string }) {
  const topic = topicById.get(id)!;
  if (!topic.written) {
    return <span title="Coming later" className={cn("text-muted-foreground", className)}>{children ?? topic.title}</span>;
  }
  return <Link href={`/explore/topics/${id}`} className={cn(LINK, className)}>{children ?? topic.title}</Link>;
}
