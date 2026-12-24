import { NextResponse, type NextRequest } from "next/server";
import { remoteLaporanUrl, remoteProdukUrl } from "@/lib/zones";

const TIMEOUT_MS = 2000;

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

export async function proxy(request: NextRequest) {
  // Tiap remote punya secret sendiri, jadi satu yang bocor tidak membuka remote lain.
  const { remoteUrl, secret } = request.nextUrl.pathname.startsWith("/laporan")
    ? { remoteUrl: remoteLaporanUrl, secret: process.env.ZONE_SECRET_LAPORAN }
    : { remoteUrl: remoteProdukUrl, secret: process.env.ZONE_SECRET_PRODUK };

  if (!(await isAlive(remoteUrl))) {
    console.error(`Remote tidak merespons: ${remoteUrl}`);
    // Next.js mengabaikan status di rewrite, jadi halaman ini terkirim sebagai 200.
    return NextResponse.rewrite(
      new URL("/layanan-tidak-tersedia", request.url),
    );
  }

  // Sisipkan secret supaya remote tahu permintaan ini datang dari host resmi.
  const headers = new Headers(request.headers);
  headers.set("x-zone-secret", secret ?? "");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/produk/:path*", "/laporan/:path*"],
};
