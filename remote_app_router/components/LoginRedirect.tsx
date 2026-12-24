"use client";

import { useEffect } from "react";

// /login ada di zone host, jadi perlu pindah halaman penuh, bukan redirect() dari Next.js.
export default function LoginRedirect() {
  useEffect(() => {
    window.location.replace("/login");
  }, []);

  return (
    <p className="mt-2">
      Kamu belum login.{" "}
      <a href="/login" className="underline">
        Login
      </a>
    </p>
  );
}
