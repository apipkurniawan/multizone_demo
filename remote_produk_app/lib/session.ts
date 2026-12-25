import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { headers } from "next/headers";

// Token sesi dikirim host lewat header ini (host_app_router/proxy.ts), bukan lewat cookie.
const SESSION_HEADER = "x-zone-session";

const ROLES = ["admin", "staf"] as const;
type Role = (typeof ROLES)[number];

type Session = { username: string; role: Role; expiresAt: number };

// SESSION_SECRET di sini khusus untuk zone ini, jadi tidak bisa dipakai membuat sesi di zone lain.
export function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET belum diisi di .env");
  return createHmac("sha256", secret).update(payload).digest();
}

// Mengembalikan isi token hanya jika tanda tangannya benar.
export function readToken(token: string | null | undefined): unknown {
  const [payload, signature] = token?.split(".") ?? [];
  if (!payload || !signature) return null;

  const actual = Buffer.from(signature, "base64url");
  const expected = sign(payload);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  return JSON.parse(Buffer.from(payload, "base64url").toString());
}

function verifySession(
  token: string | null | undefined,
): Session | null {
  const session = readToken(token) as Session | null;
  if (!session) return null;
  // Sesi tanpa role yang dikenal (misalnya dari versi lama) harus login ulang.
  if (!ROLES.includes(session.role)) return null;
  return session.expiresAt > Date.now() ? session : null;
}

// Sesi admin/staf dari host_app_router.
export async function getSession() {
  const token = (await headers()).get(SESSION_HEADER);
  await io(); // Masa berlaku sesi harus dihitung per permintaan.
  return verifySession(token);
}
