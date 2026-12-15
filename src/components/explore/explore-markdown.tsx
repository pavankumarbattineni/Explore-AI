import ReactMarkdown, { defaultUrlTransform, type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";

import { CodeBlock } from "@/components/shared/code-block";
import { eras, paperById } from "@/lib/explore/content";
import { Core } from "./core";
import { Interactive } from "./interactive";
import { Bars, Steps } from "./simple-figures";
import { ModelLink, ToolLink, TopicLink } from "./links";

const OWN_LINK = /^(topic|tool|model|paper|cite):(.+)$/;

const components: Components = {
  a({ href = "", children }) {
    const [, kind, id] = href.match(OWN_LINK) ?? [];
    switch (kind) {
      case "topic":
        return <TopicLink id={id}>{children}</TopicLink>;
      case "tool":
        return <ToolLink id={id}>{children}</ToolLink>;
      case "model":
        return <ModelLink id={id}>{children}</ModelLink>;
      case "cite":
        return (
          <sup className="font-sans text-[0.7em] leading-none">
            <a href={`#source-${children}`} title={paperById.get(id)?.title} aria-label={`Source ${children}`} className="rounded-sm px-0.5 text-sage-text hover:underline">
              {children}
            </a>
          </sup>
        );
      default:
        return (
          <a href={kind === "paper" ? paperById.get(id)?.url : href} target="_blank" rel="noreferrer" className="underline decoration-sage-text/50 underline-offset-[3px] hover:decoration-current">
            {children}
          </a>
        );
    }
  },
  table: ({ children }) => (
    <div className="explore-table" tabIndex={0} role="region" aria-label="Table">
      <table>{children}</table>
    </div>
  ),
  // Fenced blocks: a lab, a figure, or code.
  pre({ node }) {
    const code = node?.children[0];
    if (code?.type !== "element") return null;
    const language = String((code.properties.className as string[] | undefined)?.[0] ?? "").replace("language-", "");
    const text = code.children.map((child) => ("value" in child ? child.value : "")).join("").trim();
    if (language === "figure" && text === "eras") return <div className="explore-wide max-w-3xl"><Core eras={eras} /></div>;
    if (language === "lab" || language === "figure") return <div className="explore-wide"><Interactive id={text} /></div>;
    if (language === "steps") return <div className="explore-wide"><Steps text={text} /></div>;
    if (language === "bars") return <div className="explore-wide"><Bars text={text} /></div>;
    return <div className="not-prose"><CodeBlock language={language} code={text} /></div>;
  },
};

/** A topic's text. Renders on the server: the browser gets no Markdown or maths library. */
export function ExploreMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: false }]]}
      rehypePlugins={[rehypeKatex]}
      urlTransform={(url) => (OWN_LINK.test(url) ? url : defaultUrlTransform(url))}
      components={components}
    >
      {children}
    </ReactMarkdown>
  );
}
