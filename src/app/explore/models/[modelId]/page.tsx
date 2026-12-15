import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModelPage } from "@/components/pages/explore";
import { modelById, models } from "@/lib/explore/content";

interface Props {
  params: Promise<{ modelId: string }>;
}

export const generateStaticParams = () => models.map(({ id }) => ({ modelId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = modelById.get((await params).modelId);
  return model ? { title: model.name, description: model.significance } : {};
}

export default async function Page({ params }: Props) {
  const model = modelById.get((await params).modelId);
  if (!model) notFound();
  return <ModelPage model={model} />;
}
