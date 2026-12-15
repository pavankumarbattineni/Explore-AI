import type { Metadata } from "next";

import { TimelinePage } from "@/components/pages/explore";

/** Reads the filters or depth in the address, so it renders on request. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Timeline" };

const Page = () => <TimelinePage />;

export default Page;
