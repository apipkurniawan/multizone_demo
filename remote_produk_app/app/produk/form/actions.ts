"use server";

import { getFormSession } from "@/lib/form-session";

export type FormState = { error?: string; success?: string } | undefined;

export async function submitRequest(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  // Action bisa dipanggil tanpa membuka halamannya, jadi sesi dicek lagi di sini.
  if (!(await getFormSession())) {
    return { error: "Sesi sudah berakhir. Muat ulang halaman untuk login lagi." };
  }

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
