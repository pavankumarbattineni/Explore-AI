import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LabPage } from "@/components/pages/explore";
import { labById, labs } from "@/lib/explore/content";

interface Props {
  params: Promise<{ labId: string }>;
}

export const generateStaticParams = () => labs.map(({ id }) => ({ labId: id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lab = labById.get((await params).labId);
  return lab ? { title: `${lab.title} lab`, description: `${lab.question} ${lab.what}` } : {};
}

export default async function Page({ params }: Props) {
  const lab = labById.get((await params).labId);
  if (!lab) notFound();
  return <LabPage lab={lab} />;
}
