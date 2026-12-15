import { GlossaryView } from "@/components/explore/glossary-view";
import { PageIntro } from "@/components/explore/parts";
import { glossary, topicById } from "@/lib/explore/content";

const ENTRIES = glossary
  .map(({ term, definition, topic }) => {
    const page = topic ? topicById.get(topic) : undefined;
    return { term, definition: definition.replace(/\.$/, ""), topic: page?.written ? { id: page.id, title: page.title } : null };
  })
  .sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

export function GlossaryPage() {
  return (
    <>
      <PageIntro title="Glossary">{glossary.length} words you will meet, each in a sentence or two.</PageIntro>
      <GlossaryView entries={ENTRIES} />
    </>
  );
}
