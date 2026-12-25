// Alamat zone remote. Untuk production, isi semua env ini saat build dan saat aplikasi jalan.
export const remoteProdukUrl =
  process.env.REMOTE_PRODUK_URL ?? "http://localhost:3001";
export const remoteLaporanUrl =
  process.env.REMOTE_LAPORAN_URL ?? "http://localhost:3003";
export const remoteStokUrl =
  process.env.REMOTE_STOK_URL ?? "http://localhost:3004";
export const remotePromoUrl =
  process.env.REMOTE_PROMO_URL ?? "http://localhost:3005";
