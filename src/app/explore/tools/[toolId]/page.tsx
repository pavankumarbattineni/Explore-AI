import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/pages/explore";
import { toolById, tools } from "@/lib/explore/content";

interface Props {
  params: Promise<{ toolId: string }>;
}

export const generateStaticParams = () => tools.map(({ id }) => ({ toolId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = toolById.get((await params).toolId);
  return tool ? { title: tool.name, description: tool.what } : {};
}

export default async function Page({ params }: Props) {
  const tool = toolById.get((await params).toolId);
  if (!tool) notFound();
  return <ToolPage tool={tool} />;
}
