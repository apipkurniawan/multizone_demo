import Link from "next/link";

// <Link> untuk halaman di zone ini, <a> untuk halaman di zone lain.
export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15">
      <nav aria-label="Menu footer" className="flex gap-6 px-6 py-4 text-sm">
        <a href="/dashboard" className="hover:underline">
          Dashboard
        </a>
        <Link href="/produk" className="hover:underline">
          Produk
        </Link>
          <Link href="/laporan" className="hover:underline">
          Laporan
        </Link>
      </nav>
    </footer>
  );
}
