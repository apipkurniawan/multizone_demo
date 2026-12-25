import { inject, makeStateKey, REQUEST_CONTEXT, TransferState } from '@angular/core';

export type StokItem = { nama: string; jumlah: number };
export type StokData = { username: string; items: StokItem[] };

const STOK_KEY = makeStateKey<StokData | null>('stok');

// Di server, data datang dari server.ts lalu dititipkan di HTML.
// Di browser, data dibaca dari titipan itu, jadi tidak perlu diminta ulang.
export function injectStokData(): StokData | null {
  const state = inject(TransferState);
  const fromServer = inject(REQUEST_CONTEXT, { optional: true }) as StokData | null;
  if (fromServer) state.set(STOK_KEY, fromServer);
  return state.get(STOK_KEY, null);
}
