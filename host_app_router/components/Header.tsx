import Link from "next/link";

// <Link> untuk halaman di zone ini, <a> untuk halaman di zone lain.
export default function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" className="flex gap-6 px-6 py-4">
        <Link href="/dashboard" className="hover:underline">
          Dashboard
        </Link>
        <a href="/produk" className="hover:underline">
          Produk
        </a>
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
