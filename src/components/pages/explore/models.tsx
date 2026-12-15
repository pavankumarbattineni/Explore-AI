import { ModelsView } from "@/components/explore/models-view";
import { PageIntro } from "@/components/explore/parts";
import { models } from "@/lib/explore/content";

const ENTRIES = models.map(({ id, name, developer, date, category, access, significance, logo }) => ({ id, name, developer, date, category, access, significance, logo }));

export function ModelsPage() {
  return (
    <>
      <PageIntro title="Models that mattered">
        {models.length} models that changed something, with what was new about each and where it falls short. Newest first.
      </PageIntro>
      <ModelsView models={ENTRIES} />
    </>
  );
}
