import { Suspense } from "react";
import { redirect } from "next/navigation";
import { logout } from "@/app/login/actions";
import { getSession } from "@/lib/session";

// Sesi dicek di sini, sebelum isi dashboard dirender.
async function DashboardContent() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <>
      <p className="mt-2">Halo, {session.username} ({session.role}).</p>
      <p className="mt-2">Halaman ini dari zone host_app_router.</p>
      <form action={logout} className="mt-6">
        <button type="submit" className="underline">
          Logout
        </button>
      </form>
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <Suspense fallback={<p className="mt-2">Memuat...</p>}>
        <DashboardContent />
      </Suspense>
    </main>
  );
}
