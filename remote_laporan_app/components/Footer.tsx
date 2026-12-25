// Semua menu pakai <a>: data <Link> (/_next/data) tidak sampai ke zone ini kalau dibuka lewat host.
export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15">
      <nav aria-label="Menu footer" className="flex gap-6 px-6 py-4 text-sm">
        <a href="/dashboard" className="hover:underline">
          Dashboard
        </a>
        <a href="/produk" className="hover:underline">
          Produk
        </a>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/laporan" className="hover:underline">
          Laporan
        </a>
        <a href="/stok" className="hover:underline">
          Stok
        </a>
        <a href="/promo" className="hover:underline">
          Promo
        </a>
      </nav>
    </footer>
  );
}
