import hljs from "highlight.js/lib/common";

import { CopyButton } from "./copy-button";

const LABELS: Record<string, string> = { python: "Python", bash: "Shell", json: "JSON", typescript: "TypeScript" };

/** A fenced code block. Coloured on the server: the browser gets no highlighter. */
export function CodeBlock({ language, code }: { language: string; code: string }) {
  // highlight.js returns the code HTML-escaped, wrapped in token spans.
  const html = hljs.getLanguage(language) ? hljs.highlight(code, { language }).value : null;
  const style = "hljs block font-mono text-[0.875em] leading-relaxed whitespace-pre";
  return (
    <div className="mb-3 overflow-hidden rounded-lg border border-border font-sans last:mb-0">
      <div className="flex items-center justify-between gap-2 border-b border-border bg-muted px-3 py-1">
        <span className="truncate text-xs text-muted-foreground">{LABELS[language] ?? (language || "Code")}</span>
        <CopyButton text={code} label="Copy code" />
      </div>
      <pre className="overflow-x-auto bg-card p-3">
        {html ? <code className={style} dangerouslySetInnerHTML={{ __html: html }} /> : <code className={style}>{code}</code>}
      </pre>
    </div>
  );
}
