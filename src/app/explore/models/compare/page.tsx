import type { Metadata } from "next";

import { ComparePage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Compare models" };

interface Props {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

/** Reads the choice in the address, so it renders on request. */
export default async function Page({ searchParams }: Props) {
  const { ids, q, only } = await searchParams;
  return <ComparePage ids={String(ids ?? "")} q={String(q ?? "")} only={only === "differences"} />;
}
