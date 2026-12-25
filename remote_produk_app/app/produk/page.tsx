import { Suspense } from "react";
import { io } from "next/cache";
import { headers } from "next/headers";
import Link from "next/link";
import LoginRedirect from "@/components/LoginRedirect";
import { SESSION_HEADER, verifySession } from "@/lib/session";
import { getZoneHost } from "@/lib/zone-host";

// Hanya host_app_router yang punya login, jadi sesi hanya dicek kalau dibuka dari sana.
async function ProdukContent() {
  if ((await getZoneHost()) === "host_pages_router") {
    return <ProdukInfo showLoginRequester />;
  }

  const token = (await headers()).get(SESSION_HEADER);
  await io(); // Masa berlaku sesi harus dihitung per permintaan.
  const session = verifySession(token);
  if (!session) return <LoginRedirect />;

  return (
    <>
      <p className="mt-2">Halo, {session.username}.</p>
      <ProdukInfo />
    </>
  );
}

function ProdukInfo({ showLoginRequester = false }) {
  return (
    <>
      <p className="mt-2">Halaman ini dari zone remote_produk_app.</p>
      <p className="mt-2 flex gap-4 flex-col">
        <Link href="/produk/form" className="underline">
          Buat permintaan produk
        </Link>
        {showLoginRequester && (
          <Link href="/produk/login-requester" className="underline">
            Login as Requester
          </Link>
        )}
      </p>
    </>
  );
}

export default function ProdukPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Produk</h1>
      <Suspense fallback={<p className="mt-2">Memuat...</p>}>
        <ProdukContent />
      </Suspense>
    </main>
  );
}
