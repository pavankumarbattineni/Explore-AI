import type { Metadata } from "next";

import { GlossaryPage } from "@/components/pages/explore";

/** Reads the filters or depth in the address, so it renders on request. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Glossary" };

const Page = () => <GlossaryPage />;

export default Page;
