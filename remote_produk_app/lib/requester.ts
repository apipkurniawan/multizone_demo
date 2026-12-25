import { io } from "next/cache";
import { cookies } from "next/headers";
import { readToken, sign } from "./session";

const REQUESTER_COOKIE = "requester_session";
const COOKIE_PATH = "/produk"; // Cookie tidak dikirim browser ke zone lain.
const MAX_AGE = 60 * 60 * 8; // 8 jam, dalam detik

// role membedakan token ini dari sesi admin/staf yang ditandatangani dengan secret yang sama.
type RequesterSession = {
  username: string;
  role: "requester";
  expiresAt: number;
};

export async function createRequesterSession(username: string) {
  const session: RequesterSession = {
    username,
    role: "requester",
    expiresAt: Date.now() + MAX_AGE * 1000,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const token = `${payload}.${sign(payload).toString("base64url")}`;

  (await cookies()).set(REQUESTER_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: MAX_AGE,
  });
}

export async function getRequesterSession() {
  const token = (await cookies()).get(REQUESTER_COOKIE)?.value;
  await io(); // Masa berlaku sesi harus dihitung per permintaan.
  const session = readToken(token) as RequesterSession | null;
  if (session?.role !== "requester") return null;
  return session.expiresAt > Date.now() ? session : null;
}

export async function deleteRequesterSession() {
  (await cookies()).delete({ name: REQUESTER_COOKIE, path: COOKIE_PATH });
}
