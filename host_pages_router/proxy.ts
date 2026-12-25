import { NextResponse, type NextRequest } from "next/server";

// Sisipkan secret supaya zone produk tahu permintaan ini datang dari host_pages_router.
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-zone-secret", process.env.ZONE_SECRET_PRODUK ?? "");
  // Sesi login milik host_app_router tidak berlaku di host ini, jadi tidak diteruskan.
  headers.delete("x-zone-session");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/produk/:path*"],
};
