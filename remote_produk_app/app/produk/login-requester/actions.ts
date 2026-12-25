"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { createRequesterSession, deleteRequesterSession } from "@/lib/requester";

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
