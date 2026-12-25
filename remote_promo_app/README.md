# remote_promo_app

Contoh zone multi-zone dengan Vue (Nuxt). Dibuka lewat `host_app_router` di http://localhost:3000/promo.

- `pnpm dev`: server development di port 3005
- `pnpm build` lalu `pnpm start`: mode production

Isi `.env` dulu (tidak ikut ke Git):

- `ZONE_SECRET`: sama dengan `ZONE_SECRET_PROMO` di host
- `SESSION_SECRET`: sama dengan `SESSION_SECRET_PROMO` di host
- `PORT`: port untuk `pnpm start`
