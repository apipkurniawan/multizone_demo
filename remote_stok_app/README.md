# remote_stok_app

Contoh zone multi-zone dengan Angular SSR. Dibuka lewat `host_app_router` di http://localhost:3000/stok.

- `pnpm dev`: server development di port 3004
- `pnpm build` lalu `pnpm start`: mode production

Isi `.env` dulu (tidak ikut ke Git):

- `ZONE_SECRET`: sama dengan `ZONE_SECRET_STOK` di host
- `SESSION_SECRET`: sama dengan `SESSION_SECRET_STOK` di host
- `PORT`: port untuk `pnpm start`

Untuk production, tambahkan domain ke `security.allowedHosts` di `angular.json`.
