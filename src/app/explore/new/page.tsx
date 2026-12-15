import type { Metadata } from "next";

import { NewPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "What's new" };

interface Props {
  searchParams: Promise<{ kind?: string | string[] }>;
}

/** Reads the kind in the address, so it renders on request. */
export default async function Page({ searchParams }: Props) {
  return <NewPage kind={String((await searchParams).kind ?? "")} />;
}
