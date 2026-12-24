// Pakai <a>, bukan next/link, karena menu bisa mengarah ke zone lain.
export default function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" className="flex gap-6 px-6 py-4">
        <a href="/produk" className="hover:underline">
          Produk
        </a>
        <a href="/dashboard" className="hover:underline">
          Dashboard
        </a>
      </nav>
    </header>
  );
}
