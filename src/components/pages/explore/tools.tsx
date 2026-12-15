import { PageIntro } from "@/components/explore/parts";
import { ToolsView } from "@/components/explore/tools-view";
import { categories, layers, tools, toolsCheckedAt } from "@/lib/explore/content";
import { formatDay } from "@/lib/explore/format";

const ENTRIES = tools
  .map(({ id, name, maker, category, openness, what, status, logo }) => ({ id, name, maker, category, openness, what, status, logo }))
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

export function ToolsPage() {
  return (
    <>
      <PageIntro title="Tools">
        {tools.length} tools on the eight layers of an AI product, from what people click down to the chips. In alphabetical order, last checked on {formatDay(toolsCheckedAt)}. Being listed is not a recommendation.
      </PageIntro>
      <ToolsView layers={layers} categories={categories} tools={ENTRIES} />
    </>
  );
}
