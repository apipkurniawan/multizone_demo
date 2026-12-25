import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';
import type { StokData } from './app/stok/stok-data';
import { SESSION_HEADER, verifySession } from './server/session';
import { getStok } from './server/stok';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.disable('x-powered-by');

// Sama dengan securityHeaders di next.config.ts milik zone lain.
app.use((_req, res, next) => {
  res.setHeader('Content-Security-Policy', "frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Aset statis tetap bisa diakses langsung, sama seperti zone lain.
app.use(
  '/stok',
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

// Hanya terima permintaan dari host yang membawa secret yang sama.
app.use((req, res, next) => {
  const secret = process.env['ZONE_SECRET'];
  if (!secret || req.get('x-zone-secret') !== secret) {
    res
      .status(403)
      .send(
        '<!doctype html><html lang="id"><title>Akses ditolak</title><h1>Akses ditolak</h1><p>Halaman ini tidak bisa dibuka dari alamat ini.</p></html>',
      );
    return;
  }
  next();
});

// Sesi dicek di sini, sebelum Angular merender halaman. Data hanya dikirim kalau sudah login.
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'private, no-store');

  const session = verifySession(req.get(SESSION_HEADER));
  if (!session) {
    res.redirect('/login'); // Halaman /login ada di zone host_app_router.
    return;
  }

  const data: StokData = { username: session.username, items: getStok() };
  angularApp
    .handle(req, data)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 3004;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`remote_stok_app jalan di http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
