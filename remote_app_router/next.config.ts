import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Supaya JS/CSS zone ini tidak bentrok dengan milik host.
  assetPrefix: "/produk-static",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
