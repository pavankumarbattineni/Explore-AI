import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AssistantPage } from "@/components/pages/explore";
import { assistantById, assistants } from "@/lib/explore/content";

interface Props {
  params: Promise<{ assistantId: string }>;
}

export const generateStaticParams = () => assistants.map(({ id }) => ({ assistantId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const assistant = assistantById.get((await params).assistantId);
  return assistant ? { title: assistant.name, description: assistant.about } : {};
}

export default async function Page({ params }: Props) {
  const assistant = assistantById.get((await params).assistantId);
  if (!assistant) notFound();
  return <AssistantPage assistant={assistant} />;
}
