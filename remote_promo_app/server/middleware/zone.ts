// Berjalan sebelum semua halaman dan API di zone ini.
export default defineEventHandler((event) => {
  // Aset statis tetap bisa diakses langsung, sama seperti zone lain.
  if (event.path.startsWith("/_nuxt/")) return;

  setResponseHeader(event, "Cache-Control", "private, no-store");

  // Hanya terima permintaan dari host yang membawa secret yang sama.
  const secret = process.env.ZONE_SECRET;
  if (!secret || getRequestHeader(event, "x-zone-secret") !== secret) {
    setResponseStatus(event, 403);
    return '<!doctype html><html lang="id"><title>Akses ditolak</title><h1>Akses ditolak</h1><p>Halaman ini tidak bisa dibuka dari alamat ini.</p></html>';
  }

  const session = verifySession(getRequestHeader(event, SESSION_HEADER));
  if (session) {
    event.context.session = session;
    return;
  }
  if (event.path.startsWith("/api/")) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  return sendRedirect(event, "/login"); // Halaman /login ada di zone host_app_router.
});
