import { Suspense } from "react";
import { io } from "next/cache";
import { headers } from "next/headers";
import LoginRedirect from "@/components/LoginRedirect";
import { SESSION_HEADER, verifySession } from "@/lib/session";

// Sesi dicek di sini, sebelum isi produk dirender.
async function ProdukContent() {
  const token = (await headers()).get(SESSION_HEADER);
  await io(); // Masa berlaku sesi harus dihitung per permintaan.
  const session = verifySession(token);
  if (!session) return <LoginRedirect />;

  return (
    <>
      <p className="mt-2">Halo, {session.username}.</p>
      <p className="mt-2">Halaman ini dari zone remote_app_router.</p>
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
