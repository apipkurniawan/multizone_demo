import { NextResponse, type NextRequest } from "next/server";
import { identifyHost, ZONE_SECRET_HEADER } from "@/lib/zone-host";

// Hanya terima permintaan dari host yang membawa secret yang dikenal.
export function proxy(request: NextRequest) {
  const host = identifyHost(request.headers.get(ZONE_SECRET_HEADER));
  const isLoginRequester = request.nextUrl.pathname.startsWith(
    "/produk/login-requester",
  );

  // Login requester hanya boleh dibuka dari host_pages_router.
  if (!host || (isLoginRequester && host !== "host_pages_router")) {
    return NextResponse.rewrite(new URL("/akses-ditolak", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Aset statis dikecualikan, jadi tetap bisa diakses langsung.
  matcher: ["/((?!produk-static|_next/static|_next/image|favicon.ico).*)"],
};
