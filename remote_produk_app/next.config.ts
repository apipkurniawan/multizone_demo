import type { NextConfig } from "next";

const securityHeaders = [
  // Halaman tidak boleh ditampilkan di dalam iframe (mencegah clickjacking).
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  // Browser tidak boleh menebak tipe file.
  // nosniff menjaga supaya file yang bukan script tidak dijalankan sebagai script.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Situs lain hanya menerima nama domain, bukan URL lengkap.
  // Referrer-Policy menjaga supaya isi URL-mu tidak bocor ke situs lain.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  /* config options here */
  // Supaya JS/CSS zone ini tidak bentrok dengan milik host.
  assetPrefix: "/produk-static",
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Mengaktifkan forbidden() untuk halaman 403.
    authInterrupts: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
