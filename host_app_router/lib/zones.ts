// Alamat zone remote. Untuk production, isi kedua env ini saat build dan saat aplikasi jalan.
export const remoteProdukUrl =
  process.env.REMOTE_PRODUK_URL ?? "http://localhost:3001";
export const remoteLaporanUrl =
  process.env.REMOTE_LAPORAN_URL ?? "http://localhost:3003";
