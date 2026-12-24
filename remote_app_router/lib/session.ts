import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "session";

const ROLES = ["admin", "staf"] as const;
type Role = (typeof ROLES)[number];

type Session = { username: string; role: Role; expiresAt: number };

// Remote hanya memeriksa cookie; yang membuatnya adalah host (host_app_router/lib/session.ts).
export function verifySession(token: string | undefined): Session | null {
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
