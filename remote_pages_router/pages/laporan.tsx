import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// Sesi dicek di server setiap kali halaman dibuka.
export const getServerSideProps: GetServerSideProps<{
  username: string;
}> = async ({ req }) => {
  const session = verifySession(req.cookies[SESSION_COOKIE]);
  if (!session) {
    return { redirect: { destination: "/login", permanent: false } };
  }
  return { props: { username: session.username } };
};

export default function LaporanPage({
  username,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <main className="flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold">Laporan</h1>
      <p className="mt-2">Halo, {username}.</p>
      <p className="mt-2">Halaman ini dari zone remote_pages_router.</p>
    </main>
  );
}
