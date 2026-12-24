import type { NextConfig } from "next";

// Alamat zone remote; isi REMOTE_URL saat build untuk production.
const remoteUrl = process.env.REMOTE_PRODUK_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  /* config options here */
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
  async rewrites() {
    return [
      { source: "/produk", destination: `${remoteUrl}/produk` },
      { source: "/produk/:path+", destination: `${remoteUrl}/produk/:path+` },
      {
        source: "/produk-static/:path+",
        destination: `${remoteUrl}/produk-static/:path+`,
      },
    ];
  },
};

export default nextConfig;
