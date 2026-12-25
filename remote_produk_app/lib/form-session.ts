import { getRequesterSession } from "./requester";
import { getSession } from "./session";
import { getZoneHost } from "./zone-host";

// Form dijaga login sesuai host: requester di host_pages_router, admin/staf di host_app_router.
export async function getFormSession() {
  switch (await getZoneHost()) {
    case "host_pages_router":
      return getRequesterSession();
    case "host_app_router":
      return getSession();
    default:
      return null;
  }
}
