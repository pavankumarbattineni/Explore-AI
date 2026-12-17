import type { Metadata } from "next";

import { RoadmapsPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Roadmaps", description: "Sixteen AI jobs, and what to learn for each, in order." };

const Page = () => <RoadmapsPage />;

export default Page;
