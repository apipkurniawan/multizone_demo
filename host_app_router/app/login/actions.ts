"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/session";

export type LoginState = { error: string } | undefined;

function isEqual(input: string, expected: string | undefined) {
  if (!expected) return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(input), hash(expected));
}

export async function login(
  _state: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  // Satu akun demo dari .env. Untuk aplikasi sungguhan, pakai database dan password yang di-hash.
  const validUsername = isEqual(username, process.env.DEMO_USERNAME);
  const validPassword = isEqual(password, process.env.DEMO_PASSWORD);
  if (!validUsername || !validPassword) {
    return { error: "Username atau password salah." };
  }

  await createSession(username);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
