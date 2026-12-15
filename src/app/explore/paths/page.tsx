import type { Metadata } from "next";

import { PathsPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Learning paths" };

const Page = () => <PathsPage />;

export default Page;
