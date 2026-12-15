import type { Metadata } from "next";
import { Suspense } from "react";

import { FamiliesPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Model families" };

/** The browser reads the picked model from the address. */
const Page = () => <Suspense><FamiliesPage /></Suspense>;

export default Page;
