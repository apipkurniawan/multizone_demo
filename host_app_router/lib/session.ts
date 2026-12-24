import { io } from "next/cache";
import { cookies } from "next/headers";
import { createToken, verifyToken, type Role } from "./token";

export const SESSION_COOKIE = "session";
const MAX_AGE = 60 * 60 * 8; // 8 jam, dalam detik

export async function createSession(username: string, role: Role) {
  const token = createToken(
    { username, role, expiresAt: Date.now() + MAX_AGE * 1000 },
    process.env.SESSION_SECRET,
  );

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  await io(); // Masa berlaku sesi harus dihitung per permintaan, bukan saat prerender.
  return verifyToken(token, process.env.SESSION_SECRET);
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
