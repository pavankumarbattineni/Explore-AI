import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CatalogueModelPage, ModelPage } from "@/components/pages/explore";
import { catalogueById } from "@/lib/explore/catalogue";
import { modelById, models } from "@/lib/explore/content";

interface Props {
  params: Promise<{ modelId: string }>;
}

/** The profiled ones; the rest of the catalogue renders on its first visit. */
export const generateStaticParams = () => models.map(({ id }) => ({ modelId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { modelId } = await params;
  const model = modelById.get(modelId);
  if (model) return { title: model.name, description: model.significance };
  const record = catalogueById.get(modelId);
  return record ? { title: record.name, description: `${record.name}${record.developer && ` by ${record.developer}`}: size, access and source.` } : {};
}

export default async function Page({ params }: Props) {
  const { modelId } = await params;
  const model = modelById.get(modelId);
  if (model) return <ModelPage model={model} />;
  const record = catalogueById.get(modelId);
  if (!record) notFound();
  return <CatalogueModelPage model={record} />;
}
