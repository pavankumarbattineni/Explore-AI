import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TopicPage } from "@/components/pages/explore";
import { loadTopic, topicById } from "@/lib/explore/content";

/** Reads the filters or depth in the address, so it renders on request. */
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ topicId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = topicById.get((await params).topicId);
  return topic ? { title: topic.title, description: topic.summary } : {};
}

export default async function Page({ params }: Props) {
  const { topicId } = await params;
  const topic = topicById.get(topicId);
  const body = await loadTopic(topicId);
  if (!topic || !body) notFound();
  return <TopicPage topic={topic} body={body} />;
}
