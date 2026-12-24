import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Supaya JS/CSS zone ini tidak bentrok dengan milik host.
  assetPrefix: "/laporan-static",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  reactStrictMode: true,
};

export default nextConfig;
