import { createHmac, timingSafeEqual } from "node:crypto";

// Token sesi dikirim host lewat header ini (host_app_router/proxy.ts), bukan lewat cookie.
export const SESSION_HEADER = "x-zone-session";

const ROLES = ["admin", "staf"] as const;
type Role = (typeof ROLES)[number];

export type Session = { username: string; role: Role; expiresAt: number };

// SESSION_SECRET di sini khusus untuk zone ini, jadi tidak bisa dipakai membuat sesi di zone lain.
export function verifySession(
  token: string | null | undefined,
): Session | null {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET belum diisi di .env");

  const [payload, signature] = token?.split(".") ?? [];
  if (!payload || !signature) return null;

  const actual = Buffer.from(signature, "base64url");
  const expected = createHmac("sha256", secret).update(payload).digest();
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return null;
  }

  const session: Session = JSON.parse(
    Buffer.from(payload, "base64url").toString(),
  );
  // Sesi tanpa role yang dikenal (misalnya dari versi lama) harus login ulang.
  if (!ROLES.includes(session.role)) return null;
  return session.expiresAt > Date.now() ? session : null;
}
