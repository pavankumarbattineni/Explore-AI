import { ExploreBar } from "@/components/explore/explore-bar";
import { toolsCheckedAt } from "@/lib/explore/content";
import { formatDay } from "@/lib/explore/format";
import "./explore.css";

export default function ExploreLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="@container relative flex h-dvh flex-col overflow-y-auto">
      <ExploreBar />
      <div className="flex-1">{children}</div>
      <footer className="border-t border-border px-4 py-5 text-[0.8125rem] text-muted-foreground @3xl:px-6">
        Explore AI is an independent project. Names and logos belong to their owners and appear only to identify them, and no affiliation or endorsement is implied. Tools last checked on {formatDay(toolsCheckedAt)}.
      </footer>
    </main>
  );
}
