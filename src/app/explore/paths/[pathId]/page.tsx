import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PathPage } from "@/components/pages/explore";
import { pathById, paths } from "@/lib/explore/content";

interface Props {
  params: Promise<{ pathId: string }>;
}

export const generateStaticParams = () => paths.map(({ id }) => ({ pathId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = pathById.get((await params).pathId);
  return path ? { title: path.title, description: `${path.outcome}. For: ${path.audience}.` } : {};
}

export default async function Page({ params }: Props) {
  const path = pathById.get((await params).pathId);
  if (!path) notFound();
  return <PathPage path={path} />;
}
