import Menu from "./Menu";

export default function Header() {
  return (
    <header className="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" className="flex gap-6 px-6 py-4">
        <Menu />
      </nav>
    </header>
  );
}
