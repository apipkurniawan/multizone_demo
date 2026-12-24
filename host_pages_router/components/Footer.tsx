export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15">
      <nav aria-label="Menu footer" className="flex gap-6 px-6 py-4 text-sm">
        <a href="/produk" className="hover:underline">
          Produk
        </a>
        <a href="/dashboard" className="hover:underline">
          Dashboard
        </a>
      </nav>
    </footer>
  );
}
