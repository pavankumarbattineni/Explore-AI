import type { Metadata } from "next";

import { AssistantsPage } from "@/components/pages/explore";

export const metadata: Metadata = { title: "Assistants", description: "What ChatGPT, Claude, Gemini, Copilot and others can do, side by side." };

const Page = () => <AssistantsPage />;

export default Page;
