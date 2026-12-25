import { forbidden } from "next/navigation";

// Tujuan rewrite dari proxy.ts saat secret tidak cocok. Tampilannya ada di app/forbidden.tsx.
export default function AccessDeniedPage() {
  forbidden();
}
