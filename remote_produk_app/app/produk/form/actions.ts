"use server";

export type FormState = { error?: string; success?: string } | undefined;

export async function submitRequest(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  // TODO: sementara tanpa login. Kalau login diwajibkan lagi, cek getRequesterSession() di sini
  // juga, karena action bisa dipanggil tanpa membuka halamannya.
  const nama = String(formData.get("nama") ?? "").trim();
  const jumlah = Number(formData.get("jumlah"));
  const keterangan = String(formData.get("keterangan") ?? "").trim();

  if (!nama || nama.length > 100) {
    return { error: "Nama produk wajib diisi, maksimal 100 karakter." };
  }
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 1000) {
    return { error: "Jumlah harus bilangan bulat dari 1 sampai 1000." };
  }
  if (keterangan.length > 500) {
    return { error: "Keterangan maksimal 500 karakter." };
  }

  // TODO: simpan permintaan ke database. Saat ini datanya belum disimpan.
  return { success: `Data valid: ${nama}, ${jumlah} buah (demo, belum disimpan).` };
}
