import type { Session } from "../utils/session";

// Data contoh. Untuk aplikasi sungguhan, ambil dari database di sini.
const items = [
  { nama: "Promo Akhir Tahun", diskon: 25, aktif: true },
  { nama: "Gratis Ongkir", diskon: 10, aktif: true },
  { nama: "Promo Kemerdekaan", diskon: 17, aktif: false },
];

export default defineEventHandler((event) => {
  // Sesi diisi oleh server/middleware/zone.ts.
  const session = event.context.session as Session | undefined;
  if (!session) throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  return { username: session.username, items };
});
