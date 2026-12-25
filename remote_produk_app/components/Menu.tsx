import { Suspense } from "react";
import Link from "next/link";
import { getZoneHost } from "@/lib/zone-host";

// <Link> untuk halaman di zone ini, <a> untuk halaman di zone lain.
async function MenuLinks() {
  const produk = (
    <Link href="/produk" className="hover:underline">
      Produk
    </Link>
  );

  if ((await getZoneHost()) === "host_pages_router") {
    return (
      <>
        <a href="/home" className="hover:underline">
          Home
        </a>
        {produk}
      </>
    );
  }

  return (
    <>
      <a href="/dashboard" className="hover:underline">
        Dashboard
      </a>
      {produk}
      <a href="/laporan" className="hover:underline">
        Laporan
      </a>
      <a href="/stok" className="hover:underline">
        Stok
      </a>
      <a href="/promo" className="hover:underline">
        Promo
      </a>
    </>
  );
}

// Menu mengikuti host yang membuka halaman ini. Fallback menjaga tinggi menu tetap sama.
export default function Menu() {
  return (
    <Suspense fallback={<span className="invisible">Menu</span>}>
      <MenuLinks />
    </Suspense>
  );
}
