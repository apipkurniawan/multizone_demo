import { forbidden } from "next/navigation";

// Halaman ini selalu menghasilkan 403, jadi tidak perlu divalidasi untuk navigasi instan.
export const instant = false;

// Tujuan rewrite dari proxy.ts saat secret tidak cocok. Tampilannya ada di app/forbidden.tsx.
export default function AccessDeniedPage() {
  forbidden();
}
