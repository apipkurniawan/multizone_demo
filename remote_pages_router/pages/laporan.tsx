import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { SESSION_HEADER, verifySession } from "@/lib/session";

type Props = { allowed: false } | { allowed: true; username: string };

// Sesi dan role dicek di server setiap kali halaman dibuka. Laporan khusus admin.
export const getServerSideProps: GetServerSideProps<Props> = async ({
  req,
  res,
}) => {
  const token = req.headers[SESSION_HEADER];
  const session = verifySession(Array.isArray(token) ? token[0] : token);
  if (!session) {
    return { redirect: { destination: "/login", permanent: false } };
  }
  if (session.role !== "admin") {
    res.statusCode = 403;
    return { props: { allowed: false } };
  }
  return { props: { allowed: true, username: session.username } };
};

export default function LaporanPage(
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
) {
  if (!props.allowed) {
    return (
      <main className="flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold">Akses ditolak</h1>
        <p className="mt-2">Laporan hanya bisa dibuka oleh admin.</p>
      </main>
    );
  }

  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Laporan</h1>
      <p className="mt-2">Halo, {props.username}.</p>
      <p className="mt-2">Halaman ini dari zone remote_pages_router.</p>
    </main>
  );
}
