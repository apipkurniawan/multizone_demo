import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getRequesterSession } from "@/lib/requester";
import LoginRequesterForm from "./LoginRequesterForm";

// Requester yang sudah login tidak perlu login lagi.
async function LoginContent() {
  if (await getRequesterSession()) redirect("/produk/form");
  return <LoginRequesterForm />;
}

export default function LoginRequesterPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Login Requester</h1>
      <Suspense fallback={<p className="mt-2">Memuat...</p>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
