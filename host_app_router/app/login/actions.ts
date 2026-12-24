"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/session";
import type { Role } from "@/lib/token";

export type LoginState = { error: string } | undefined;

type Account = {
  username: string | undefined;
  password: string | undefined;
  role: Role;
};

// Akun demo dari .env. Untuk aplikasi sungguhan, pakai database dan password yang di-hash.
function getAccounts(): Account[] {
  return [
    {
      username: process.env.DEMO_USERNAME,
      password: process.env.DEMO_PASSWORD,
      role: "admin",
    },
    {
      username: process.env.DEMO_STAF_USERNAME,
      password: process.env.DEMO_STAF_PASSWORD,
      role: "staf",
    },
  ];
}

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

  const account = getAccounts().find((account) => {
    const validUsername = isEqual(username, account.username);
    const validPassword = isEqual(password, account.password);
    return validUsername && validPassword;
  });
  if (!account) {
    return { error: "Username atau password salah." };
  }

  await createSession(username, account.role);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
