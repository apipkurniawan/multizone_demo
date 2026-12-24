import { NextResponse, type NextRequest } from "next/server";

// Sisipkan secret supaya remote tahu permintaan ini datang dari host resmi.
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-zone-secret", process.env.ZONE_SECRET ?? "");
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/produk/:path*", "/laporan/:path*"],
};
