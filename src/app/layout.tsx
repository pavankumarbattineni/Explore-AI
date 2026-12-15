import type { Metadata } from "next";

import { Providers } from "./providers";
import "./globals.css";

// Inter: interface. Source Serif 4: reading. JetBrains Mono: code.
// Archivo: headlines, for its width axis.
const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500" +
  "&family=Source+Serif+4:wght@400;600&family=Archivo:wdth,wght@62..125,400..700&display=swap";

export const metadata: Metadata = {
  title: { default: "Explore AI", template: "%s | Explore AI" },
  description: "How AI works, from 1943 to today: every idea in plain words, in working detail and in maths.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS} crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
