import { RenderMode, ServerRoute } from '@angular/ssr';

// Dirender per permintaan, karena isinya tergantung sesi login.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
