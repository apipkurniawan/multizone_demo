import { Html, Head, Main, NextScript } from "next/document";

// Browser memuat halaman zone lain lebih awal saat kursor diarahkan ke link-nya.
const speculationRules = {
  prefetch: [
    {
      where: { href_matches: ["/dashboard", "/produk", "/stok", "/promo"] },
      eagerness: "moderate",
    },
  ],
};

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased">
        <Main />
        <NextScript />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(speculationRules) }}
        />
      </body>
    </Html>
  );
}
