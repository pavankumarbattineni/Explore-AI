import type { Metadata } from "next";

import { ModelsPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Models" };

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Reads the view and the filters in the address, so it renders on request. */
export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  return <ModelsPage params={Object.fromEntries(Object.entries(params).map(([name, value]) => [name, String(value ?? "")]))} />;
}
