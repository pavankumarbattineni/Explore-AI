import type { Metadata } from "next";
import { Suspense } from "react";

import { TopicMapPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Knowledge map" };

/** The browser reads the picked topic from the address. */
const Page = () => <Suspense><TopicMapPage /></Suspense>;

export default Page;
