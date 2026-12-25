import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";
import { createToken, verifyToken } from "@/lib/token";
import {
  remoteLaporanUrl,
  remoteProdukUrl,
  remotePromoUrl,
  remoteStokUrl,
} from "@/lib/zones";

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
  if (pathname.startsWith("/laporan")) {
    return {
      remoteUrl: remoteLaporanUrl,
      zoneSecret: process.env.ZONE_SECRET_LAPORAN,
      sessionSecret: process.env.SESSION_SECRET_LAPORAN,
    };
  }
  if (pathname.startsWith("/stok")) {
    return {
      remoteUrl: remoteStokUrl,
      zoneSecret: process.env.ZONE_SECRET_STOK,
      sessionSecret: process.env.SESSION_SECRET_STOK,
    };
  }
  if (pathname.startsWith("/promo")) {
    return {
      remoteUrl: remotePromoUrl,
      zoneSecret: process.env.ZONE_SECRET_PROMO,
      sessionSecret: process.env.SESSION_SECRET_PROMO,
    };
  }
  return {
    remoteUrl: remoteProdukUrl,
    zoneSecret: process.env.ZONE_SECRET_PRODUK,
    sessionSecret: process.env.SESSION_SECRET_PRODUK,
  };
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
  const { remoteUrl, zoneSecret, sessionSecret } = getRemote(
    request.nextUrl.pathname,
  );

  if (!(await isAlive(remoteUrl))) {
    console.error(`Remote tidak merespons: ${remoteUrl}`);
    // Next.js mengabaikan status di rewrite, jadi halaman ini terkirim sebagai 200.
    return NextResponse.rewrite(
      new URL("/layanan-tidak-tersedia", request.url),
    );
  }

  // Sisipkan secret supaya remote tahu permintaan ini datang dari host resmi.
  const headers = new Headers(request.headers);
  headers.set("x-zone-secret", zoneSecret ?? "");
  setZoneSession(request, headers, sessionSecret);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/produk/:path*",
    "/laporan/:path*",
    "/stok/:path*",
    "/promo/:path*",
  ],
};
