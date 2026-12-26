import type { NextConfig } from "next";
import {
  remoteLaporanUrl,
  remoteProdukUrl,
  remotePromoUrl,
  remoteStokUrl,
} from "./lib/zones";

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
      // Zone Angular. JS/CSS-nya juga ada di bawah /stok, jadi tidak perlu alamat -static.
      { source: "/stok", destination: `${remoteStokUrl}/stok` },
      { source: "/stok/:path+", destination: `${remoteStokUrl}/stok/:path+` },
      // Zone Vue (Nuxt). Tujuannya /promo/ (pakai garis miring), karena server dev Nuxt
      // mengalihkan /promo ke /promo/ dan host mengembalikannya, jadi redirect berputar.
      { source: "/promo", destination: `${remotePromoUrl}/promo/` },
      { source: "/promo/:path+", destination: `${remotePromoUrl}/promo/:path+` },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Login dan logout berjalan lewat Server Action. Buang halaman yang sudah dimuat lebih awal,
      // supaya halaman milik sesi lama tidak tampil lagi setelah user logout atau ganti akun.
      {
        source: "/:path*",
        has: [{ type: "header", key: "next-action" }],
        headers: [{ key: "Clear-Site-Data", value: '"prefetchCache"' }],
      },
    ];
  },
};

export default nextConfig;
