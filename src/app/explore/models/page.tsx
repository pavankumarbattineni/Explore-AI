import type { Metadata } from "next";

import { ModelsPage } from "@/components/pages/explore";

/** Reads the filters or depth in the address, so it renders on request. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Models" };

const Page = () => <ModelsPage />;

export default Page;
