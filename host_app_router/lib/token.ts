import { createHmac, timingSafeEqual } from "node:crypto";

const ROLES = ["admin", "staf"] as const;
export type Role = (typeof ROLES)[number];

export type Session = { username: string; role: Role; expiresAt: number };

function sign(payload: string, secret: string | undefined) {
  if (!secret) throw new Error("SESSION_SECRET belum lengkap di .env");
  return createHmac("sha256", secret).update(payload).digest();
}

// Isi token: <data base64url>.<tanda tangan>. Data bisa dibaca, tapi tidak bisa diubah.
export function createToken(session: Session, secret: string | undefined) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload, secret).toString("base64url")}`;
}

export function verifyToken(
  token: string | undefined,
  secret: string | undefined,
): Session | null {
  const [payload, signature] = token?.split(".") ?? [];
  if (!payload || !signature) return null;

  const actual = Buffer.from(signature, "base64url");
  const expected = sign(payload, secret);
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
