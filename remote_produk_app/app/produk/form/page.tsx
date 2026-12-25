import { Suspense } from "react";
import { redirect } from "next/navigation";
import LoginRedirect from "@/components/LoginRedirect";
import { getFormSession } from "@/lib/form-session";
import { getZoneHost } from "@/lib/zone-host";
import { logoutRequester } from "../login-requester/actions";
import RequestForm from "./RequestForm";

async function FormContent() {
  const isRequesterHost = (await getZoneHost()) === "host_pages_router";
  const session = await getFormSession();
  if (!session) {
    if (isRequesterHost) redirect("/produk/login-requester");
    return <LoginRedirect />; // Halaman /login ada di zone host_app_router.
  }

  return (
    <>
      <div className="mt-2 flex gap-4">
        <p>Halo, {session.username}.</p>
        {isRequesterHost && (
          <form action={logoutRequester}>
            <button type="submit" className="underline">
              Logout
            </button>
          </form>
        )}
      </div>
      <RequestForm />
    </>
  );
}

export default function FormPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Form Permintaan Produk</h1>
      <Suspense fallback={<p className="mt-2">Memuat...</p>}>
        <FormContent />
      </Suspense>
    </main>
  );
}
