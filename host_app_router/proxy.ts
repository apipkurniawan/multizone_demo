import { NextResponse, type NextRequest } from "next/server";
import { createCsp } from "@/lib/csp";
import { SESSION_COOKIE } from "@/lib/session";
import { createToken, verifyToken } from "@/lib/token";
import { remoteLaporanUrl, remoteProdukUrl } from "@/lib/zones";

const TIMEOUT_MS = 2000;
const ZONE_SESSION_MS = 60_000; // Cukup untuk satu permintaan.

// Respons apa pun di bawah 500 (termasuk 403 karena tanpa secret) berarti remote hidup.
async function isAlive(remoteUrl: string) {
  try {
    const response = await fetch(remoteUrl, {
      method: "HEAD",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.status < 500;
  } catch {
    return false;
  }
}

// Tiap remote punya secret sendiri, jadi satu yang bocor tidak membuka remote lain.
function getRemote(pathname: string) {
  if (/^\/produk(\/|$)/.test(pathname)) {
    return {
      url: remoteProdukUrl,
      zoneSecret: process.env.ZONE_SECRET_PRODUK,
      sessionSecret: process.env.SESSION_SECRET_PRODUK,
    };
  }
  if (/^\/laporan(\/|$)/.test(pathname)) {
    return {
      url: remoteLaporanUrl,
      zoneSecret: process.env.ZONE_SECRET_LAPORAN,
      sessionSecret: process.env.SESSION_SECRET_LAPORAN,
    };
  }
  return null;
}

// Ganti cookie sesi host dengan token berumur pendek yang hanya berlaku di remote tujuan.
// Remote tidak pernah menerima cookie aslinya, jadi tidak bisa memakainya di zone lain.
function setZoneSession(
  request: NextRequest,
  headers: Headers,
  secret: string | undefined,
) {
  const session = verifyToken(
    request.cookies.get(SESSION_COOKIE)?.value,
    process.env.SESSION_SECRET,
  );

  const otherCookies = (headers.get("cookie") ?? "")
    .split(/;\s*/)
    .filter((cookie) => cookie && !cookie.startsWith(`${SESSION_COOKIE}=`));
  headers.delete("cookie");
  if (otherCookies.length > 0) headers.set("cookie", otherCookies.join("; "));

  headers.delete("x-zone-session");
  if (session) {
    const expiresAt = Math.min(session.expiresAt, Date.now() + ZONE_SESSION_MS);
    headers.set(
      "x-zone-session",
      createToken({ ...session, expiresAt }, secret),
    );
  }
}

export async function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  const remote = getRemote(request.nextUrl.pathname);

  if (remote && (await isAlive(remote.url))) {
    // Sisipkan secret supaya remote tahu permintaan ini datang dari host resmi.
    // Content-Security-Policy untuk halaman ini dibuat oleh remote sendiri.
    headers.set("x-zone-secret", remote.zoneSecret ?? "");
    setZoneSession(request, headers, remote.sessionSecret);
    return NextResponse.next({ request: { headers } });
  }

  // Next.js membaca nonce dari header permintaan ini, lalu memasangnya ke script miliknya.
  const { nonce, csp } = createCsp();
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  if (remote) console.error(`Remote tidak merespons: ${remote.url}`);
  // Next.js mengabaikan status di rewrite, jadi halaman "tidak tersedia" terkirim sebagai 200.
  const response = remote
    ? NextResponse.rewrite(new URL("/layanan-tidak-tersedia", request.url), {
        request: { headers },
      })
    : NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  // Semua halaman, kecuali aset statis.
  matcher: ["/((?!_next/|produk-static|laporan-static|favicon.ico).*)"],
};
