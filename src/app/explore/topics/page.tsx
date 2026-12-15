import type { Metadata } from "next";

import { TopicsPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Topics" };

const Page = () => <TopicsPage />;

export default Page;
