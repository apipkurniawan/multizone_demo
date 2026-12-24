import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

const COOKIE_NAME = "session";
const MAX_AGE = 60 * 60 * 8; // 8 jam, dalam detik

const ROLES = ["admin", "staf"] as const;
export type Role = (typeof ROLES)[number];

type Session = { username: string; role: Role; expiresAt: number };

function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET belum diisi di .env");
  return createHmac("sha256", secret).update(payload).digest();
}

// Isi cookie: <data base64url>.<tanda tangan>. Data bisa dibaca, tapi tidak bisa diubah.
export async function createSession(username: string, role: Role) {
  const session: Session = {
    username,
    role,
    expiresAt: Date.now() + MAX_AGE * 1000,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");

  (await cookies()).set(
    COOKIE_NAME,
    `${payload}.${sign(payload).toString("base64url")}`,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: MAX_AGE,
    },
  );
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  const [payload, signature] = token?.split(".") ?? [];
  if (!payload || !signature) return null;

  const actual = Buffer.from(signature, "base64url");
  const expected = sign(payload);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  const session: Session = JSON.parse(
    Buffer.from(payload, "base64url").toString(),
  );
  await io(); // Date.now() harus dihitung per permintaan, bukan saat prerender.
  // Sesi tanpa role yang dikenal (misalnya dari versi lama) harus login ulang.
  if (!ROLES.includes(session.role)) return null;
  return session.expiresAt > Date.now() ? session : null;
}

export async function deleteSession() {
  (await cookies()).delete(COOKIE_NAME);
}
