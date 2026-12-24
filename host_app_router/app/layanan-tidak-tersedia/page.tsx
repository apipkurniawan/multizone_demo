import ReloadButton from "./ReloadButton";

// Ditampilkan oleh proxy.ts saat remote mati. URL di browser tidak berubah.
export default function ServiceUnavailablePage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Halaman sedang tidak tersedia</h1>
      <p className="mt-2">
        Bagian ini sedang bermasalah. Coba lagi beberapa saat lagi.
      </p>
      <ReloadButton />
    </main>
  );
}
