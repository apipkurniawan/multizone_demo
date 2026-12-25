import { Suspense } from "react";
import { getRequesterSession } from "@/lib/requester";
import { logoutRequester } from "../login-requester/actions";
import RequestForm from "./RequestForm";

// Hanya tampil kalau requester sedang login.
async function RequesterInfo() {
  const session = await getRequesterSession();
  if (!session) return null;

  return (
    <div className="mt-2 flex gap-4">
      <p>Halo, {session.username}.</p>
      <form action={logoutRequester}>
        <button type="submit" className="underline">
          Logout
        </button>
      </form>
    </div>
  );
}

// TODO: sementara bisa dibuka tanpa login requester.
export default function FormPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Form Permintaan Produk</h1>
      <Suspense>
        <RequesterInfo />
      </Suspense>
      <RequestForm />
    </main>
  );
}
