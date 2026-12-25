"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { forbidden, redirect } from "next/navigation";
import { createRequesterSession, deleteRequesterSession } from "@/lib/requester";
import { getZoneHost } from "@/lib/zone-host";

export type LoginState = { error: string } | undefined;

function isEqual(input: string, expected: string | undefined) {
  if (!expected) return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(input), hash(expected));
}

// Akun demo dari .env. Untuk aplikasi sungguhan, pakai database dan password yang di-hash.
export async function loginRequester(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // Action bisa dipanggil lewat halaman lain, jadi menutup route di proxy.ts saja tidak cukup.
  if ((await getZoneHost()) !== "host_pages_router") forbidden();

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  const validUsername = isEqual(username, process.env.DEMO_REQUESTER_USERNAME);
  const validPassword = isEqual(password, process.env.DEMO_REQUESTER_PASSWORD);
  if (!validUsername || !validPassword) {
    return { error: "Username atau password salah." };
  }

  await createRequesterSession(username);
  redirect("/produk/form");
}

export async function logoutRequester() {
  await deleteRequesterSession();
  redirect("/produk/login-requester");
}
