import type { NextConfig } from "next";

// Alamat zone remote; isi REMOTE_URL saat build untuk production.
const remoteProdukUrl = process.env.REMOTE_PRODUK_URL ?? "http://localhost:3001";
const remoteLaporanUrl = process.env.REMOTE_LAPORAN_URL ?? "http://localhost:3003";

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
      { source: "/produk", destination: `${remoteProdukUrl}/produk` },
      { source: "/produk/:path+", destination: `${remoteProdukUrl}/produk/:path+` },
      {
        source: "/produk-static/:path+",
        destination: `${remoteProdukUrl}/produk-static/:path+`,
      },
      { source: "/laporan", destination: `${remoteLaporanUrl}/laporan` },
      { source: "/laporan/:path+", destination: `${remoteLaporanUrl}/laporan/:path+` },
      {
        source: "/laporan-static/:path+",
        destination: `${remoteLaporanUrl}/laporan-static/:path+`,
      },
    ];
  },
};

export default nextConfig;
