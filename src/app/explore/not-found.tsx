import { PageIntro, TextLink } from "@/components/explore/parts";

export default function NotFound() {
  return (
    <PageIntro title="This page doesn't exist">
      The link may be old, or the topic isn&apos;t written yet. <TextLink href="/explore">Go to the start</TextLink> or press Ctrl K to search.
    </PageIntro>
  );
}
