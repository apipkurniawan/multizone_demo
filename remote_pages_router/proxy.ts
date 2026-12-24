import { NextResponse, type NextRequest } from "next/server";

// Hanya terima permintaan dari host yang membawa secret yang sama.
export function proxy(request: NextRequest) {
  const secret = process.env.ZONE_SECRET;
  if (!secret || request.headers.get("x-zone-secret") !== secret) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  return NextResponse.next();
}

export const config = {
  // Aset statis dikecualikan, jadi tetap bisa diakses langsung.
  matcher: ["/((?!laporan-static|_next/static|_next/image|favicon.ico).*)"],
};
