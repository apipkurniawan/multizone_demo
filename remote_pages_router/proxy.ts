import { NextResponse, type NextRequest } from "next/server";
import { createCsp } from "@/lib/csp";

// Hanya terima permintaan dari host yang membawa secret yang sama.
export function proxy(request: NextRequest) {
  const secret = process.env.ZONE_SECRET;
  const isAllowed =
    Boolean(secret) && request.headers.get("x-zone-secret") === secret;

  // Next.js membaca nonce dari header permintaan ini, lalu memasangnya ke script miliknya.
  const { nonce, csp } = createCsp();
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);

  const response = isAllowed
    ? NextResponse.next({ request: { headers } })
    : NextResponse.rewrite(new URL("/akses-ditolak", request.url), {
        request: { headers },
      });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  // Aset statis dikecualikan, jadi tetap bisa diakses langsung.
  matcher: ["/((?!laporan-static|_next/static|_next/image|favicon.ico).*)"],
};
