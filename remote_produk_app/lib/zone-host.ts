import { headers } from "next/headers";

export const ZONE_SECRET_HEADER = "x-zone-secret";

export type ZoneHost = "host_app_router" | "host_pages_router";

// Tiap host punya secret sendiri, jadi secret-nya sekaligus menunjukkan asal permintaan.
export function identifyHost(secret: string | null): ZoneHost | null {
  if (!secret) return null;
  if (secret === process.env.ZONE_SECRET) return "host_app_router";
  if (secret === process.env.ZONE_SECRET_HOST_PAGES) return "host_pages_router";
  return null;
}

export async function getZoneHost() {
  return identifyHost((await headers()).get(ZONE_SECRET_HEADER));
}
