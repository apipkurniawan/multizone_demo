import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  telemetry: false,
  devtools: { enabled: false },
  css: ["~/assets/main.css"],
  vite: { plugins: [tailwindcss()] },
  app: {
    // Semua halaman, API, dan JS/CSS zone ini ada di bawah /promo.
    baseURL: "/promo/",
    head: { title: "Promo", htmlAttrs: { lang: "id" } },
  },
  routeRules: {
    // Sama dengan securityHeaders di next.config.ts milik zone lain.
    "/**": {
      headers: {
        "Content-Security-Policy": "frame-ancestors 'none'",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      },
    },
  },
});
