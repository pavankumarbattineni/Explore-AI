import { LineageMap } from "@/components/explore/lineage-map";
import { PageIntro, TextLink } from "@/components/explore/parts";
import { topicById, topics } from "@/lib/explore/content";

const levels = new Map<string, number>();
/** How many steps a topic stands above the ones that need nothing. */
function levelOf(id: string): number {
  const known = levels.get(id);
  if (known !== undefined) return known;
  const level = Math.max(0, ...topicById.get(id)!.prerequisites.map((other) => levelOf(other) + 1));
  levels.set(id, level);
  return level;
}
const top = Math.max(...topics.map(({ id }) => levelOf(id)));
const LAYERS = Array.from({ length: top + 1 }, (_, i) => top - i).map((level) => ({
  id: String(level),
  title: level === 0 ? "Start here" : `${level} ${level === 1 ? "step" : "steps"} up`,
  depth: 8 - Math.round((level / top) * 7),
  nodes: topics.filter(({ id }) => levelOf(id) === level).map(({ id, title }) => ({ id, name: title })),
}));
const BELOW = Object.fromEntries(topics.map(({ id, prerequisites }) => [id, prerequisites]));

/** Every topic, resting on the ones it needs. */
export function TopicMapPage() {
  return (
    <>
      <PageIntro title="Knowledge map">
        All {topics.length} topics, each resting on the ones that help you understand it. Pick a topic to see what to read before it, and what it opens up. The same topics <TextLink href="/explore/topics">by subject</TextLink>.
      </PageIntro>
      <LineageMap layers={LAYERS} below={BELOW} start="rag" base="/explore/topics" words={{ below: "Read first", nothingBelow: "Nothing, you can start here", above: "Opens up", nothingAbove: "Nothing further", all: "Pick another: the deeper, the earlier to read" }} />
    </>
  );
}
