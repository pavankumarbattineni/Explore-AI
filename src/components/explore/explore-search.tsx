"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui";
import { type EntryKind, MANY, searchEntries, type SearchEntry, type SearchGroup } from "@/lib/explore/search";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const PLURAL = { Topic: "Topics", Path: "Learning paths", Roadmap: "Roadmaps", Lab: "Labs", Assistant: "Assistants and their features", Model: "Models", Tool: "Tools", News: "What changed", Term: "Terms", Paper: "Papers" } as const;
const hasMore = (group: SearchGroup) => group.total > group.entries.length && group.entries.length < MANY;
const OPEN_EVENT = "explore:search";

/** Opens the search from anywhere on an Explore page, with text already typed. */
export const openExploreSearch = (text = "") => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: text }));

/** Search over everything on the site: a button, Ctrl K or ⌘K. */
export function ExploreSearch() {
  const router = useRouter();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [active, setActive] = useState(0);
  /** The kind whose results are all shown. */
  const [openKind, setOpenKind] = useState<EntryKind | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = (event: Event) => {
      setText((event as CustomEvent<string>).detail);
      setOpenKind(null);
      setActive(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  const index = useQuery({
    queryKey: ["explore-search-index"],
    queryFn: async () => {
      const response = await fetch("/explore/search-index");
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      return (await response.json()) as SearchEntry[];
    },
    enabled: open,
    staleTime: Infinity,
  });

  const groups = searchEntries(index.data ?? [], text, openKind);
  /** What the arrow keys walk through: results, and a kind's "Show all" as its name. */
  const flat: (SearchEntry | EntryKind)[] = groups.flatMap((group) => [...group.entries, ...(hasMore(group) ? [group.kind] : [])]);
  const go = (item: SearchEntry | EntryKind) => {
    if (typeof item === "string") {
      setOpenKind(item);
      setActive(flat.indexOf(groups.find((group) => group.kind === item)!.entries[0]));
      return;
    }
    setOpen(false);
    router.push(item.href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search Explore AI"
        className="flex h-9 shrink-0 items-center gap-2 rounded-md border border-input px-2.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="hidden @2xl:inline">Search</span>
        <kbd className="hidden font-sans text-xs text-text-subtle @2xl:inline">Ctrl K</kbd>
      </button>
      <DialogContent
        showCloseButton={false}
        className="top-[12dvh] flex max-h-[76dvh] translate-y-0 flex-col gap-0 overflow-hidden p-0 sm:max-w-xl"
      >
        <DialogTitle className="sr-only">Search Explore AI</DialogTitle>
        <DialogDescription className="sr-only">Topics, paths, labs, assistants, models, tools, news, terms and papers. Use the arrow keys and Enter.</DialogDescription>
        <div className="flex items-center gap-2.5 border-b border-border px-4">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <input
            autoFocus
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls={listId}
            aria-activedescendant={flat[active] ? `${listId}-${active}` : undefined}
            aria-label="What do you want to know?"
            placeholder="What do you want to know?"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setOpenKind(null);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const next = active + (event.key === "ArrowDown" ? 1 : -1);
                if (flat.length) {
                  const to = (next + flat.length) % flat.length;
                  setActive(to);
                  document.getElementById(`${listId}-${to}`)?.scrollIntoView({ block: "nearest" });
                }
              } else if (event.key === "Enter" && flat[active]) {
                event.preventDefault();
                go(flat[active]);
              }
            }}
            className="h-12 min-w-0 flex-1 bg-transparent text-[0.9375rem] outline-none placeholder:text-text-subtle"
          />
        </div>
        <div id={listId} role="listbox" aria-label="Results" className="min-h-0 overflow-y-auto p-2">
          {groups.map((group) => (
            <div key={group.kind} role="group" aria-label={PLURAL[group.kind]} className="pb-2">
              <p className="px-2 pt-1.5 pb-1 text-[0.8125rem] text-muted-foreground">{PLURAL[group.kind]}{group.total > group.entries.length && `, ${group.entries.length} of ${group.total.toLocaleString("en-GB")}`}</p>
              {group.entries.map((entry) => {
                const i = flat.indexOf(entry);
                return (
                  <div
                    key={entry.href + entry.title}
                    id={`${listId}-${i}`}
                    role="option"
                    aria-selected={i === active}
                    onPointerMove={() => setActive(i)}
                    onClick={() => go(entry)}
                    className={cn("flex cursor-pointer items-center gap-3 rounded-md px-2 py-2", i === active && "bg-accent")}
                  >
                    {entry.logo !== undefined && <Logo file={entry.logo} name={entry.title} size={26} />}
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{entry.title}</span>
                      <span className="block truncate text-[0.8125rem] text-muted-foreground">{entry.text}</span>
                    </span>
                  </div>
                );
              })}
              {hasMore(group) && (
                <div
                  id={`${listId}-${flat.indexOf(group.kind)}`}
                  role="option"
                  aria-selected={flat.indexOf(group.kind) === active}
                  onPointerMove={() => setActive(flat.indexOf(group.kind))}
                  onClick={() => go(group.kind)}
                  className={cn("cursor-pointer rounded-md px-2 py-2 text-sm font-medium underline decoration-sage-text/50 underline-offset-[3px]", flat.indexOf(group.kind) === active && "bg-accent")}
                >
                  Show {group.total > MANY ? `the first ${MANY}` : `all ${group.total}`}
                </div>
              )}
              {group.kind === openKind && group.total > group.entries.length && <p className="px-2 py-2 text-sm text-muted-foreground">Type more to narrow it down.</p>}
            </div>
          ))}
          {flat.length === 0 && (
            <p className="px-2 py-6 text-center text-muted-foreground" role="status">
              {index.isError
                ? "Search couldn't load. Check your connection and open it again."
                : !text.trim()
                  ? "Try attention, LangGraph or Kimi K3."
                  : index.isLoading
                    ? "Loading…"
                    : `Nothing matches "${text}". Try a shorter word.`}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
