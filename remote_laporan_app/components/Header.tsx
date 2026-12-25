// Semua menu pakai <a>: data <Link> (/_next/data) tidak sampai ke zone ini kalau dibuka lewat host.
export default function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" className="flex gap-6 px-6 py-4">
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
    </header>
  );
}
