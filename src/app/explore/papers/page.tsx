import type { Metadata } from "next";

import { PapersPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Papers" };

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Reads the filters in the address, so it renders on request. */
export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  return <PapersPage params={Object.fromEntries(Object.entries(params).map(([name, value]) => [name, String(value ?? "")]))} />;
}
