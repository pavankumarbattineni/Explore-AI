"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";
import { ExploreLogo } from "./explore-logo";
import { ExploreSearch } from "./explore-search";

const SECTIONS = [
  { label: "Timeline", href: "/explore/timeline" },
  { label: "Topics", href: "/explore/topics" },
  { label: "Models", href: "/explore/models" },
  { label: "Tools", href: "/explore/tools" },
  { label: "Glossary", href: "/explore/glossary" },
];

/** The one navigation bar shared by every Explore page. */
export function ExploreBar() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  // On a phone the sections scroll sideways: keep the current one in view.
  useEffect(() => {
    nav.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);
  return (
    <div className="sticky top-0 z-30 flex h-12 items-center gap-1 border-b border-border bg-background pr-2 pl-4 @3xl:px-6">
      <nav ref={nav} aria-label="Explore AI" className="-my-1 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
        {/* Abyss is another app, so this must be a full page load. */}
        <a
          href="/agents"
          aria-label="Back to Abyss"
          className="mr-2 flex shrink-0 items-center gap-1.5 rounded-md px-1 py-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Abyss
        </a>
        <Link
          href="/explore"
          aria-current={pathname === "/explore" ? "page" : undefined}
          className="font-strata mr-2 flex shrink-0 items-center gap-2 rounded-md px-1 py-1 text-[0.9375rem] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ExploreLogo className="size-6" />
          Explore AI
        </Link>
        {SECTIONS.map(({ label, href }) => {
          const current = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "shrink-0 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                current && "bg-accent font-medium text-accent-foreground",
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <ExploreSearch />
    </div>
  );
}
