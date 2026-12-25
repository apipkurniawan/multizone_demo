import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

// User yang sudah login tidak perlu login lagi.
async function LoginContent() {
  if (await getSession()) redirect("/dashboard");
  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Login</h1>
      <Suspense fallback={<p className="mt-2">Memuat...</p>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
