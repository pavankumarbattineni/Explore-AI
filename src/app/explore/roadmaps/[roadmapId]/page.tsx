import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RoadmapPage } from "@/components/pages/explore";
import { roadmapById, roadmaps } from "@/lib/explore/content";

interface Props {
  params: Promise<{ roadmapId: string }>;
}

export const generateStaticParams = () => roadmaps.map(({ id }) => ({ roadmapId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const roadmap = roadmapById.get((await params).roadmapId);
  return roadmap ? { title: `${roadmap.title} roadmap`, description: `What to learn to become an ${roadmap.title}, in order.`.replace(/an (?=[^AEIOU])/, "a ") } : {};
}

export default async function Page({ params }: Props) {
  const roadmap = roadmapById.get((await params).roadmapId);
  if (!roadmap) notFound();
  return <RoadmapPage roadmap={roadmap} />;
}
