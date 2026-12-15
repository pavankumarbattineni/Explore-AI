import type { NextConfig } from "next";

/** Where Abyss itself runs: the "Back to Abyss" link leads there. */
const ABYSS_URL = process.env.ABYSS_URL ?? "https://abyss-fleet.vercel.app";

const nextConfig: NextConfig = {
  // Abyss serves this site at its own /explore (a Next.js "multi-zone"), so the
  // scripts and styles need a path that can't clash with Abyss's /_next.
  assetPrefix: "/explore-static",
  async redirects() {
    return [
      { source: "/", destination: "/explore", permanent: false },
      // Inside Abyss, /agents is Abyss's own page and never reaches this site.
      { source: "/agents", destination: `${ABYSS_URL}/agents`, permanent: false },
    ];
  },
};

export default nextConfig;
