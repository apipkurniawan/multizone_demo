import type { GetServerSideProps } from "next";

// Tujuan rewrite dari proxy.ts saat secret tidak cocok.
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.statusCode = 403;
  return { props: {} };
};

export default function AccessDeniedPage() {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Akses ditolak</h1>
      <p className="mt-2">Halaman ini tidak bisa dibuka dari alamat ini.</p>
    </main>
  );
}
