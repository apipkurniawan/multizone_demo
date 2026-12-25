import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  host: { class: 'flex-1 px-6 py-10' },
  template: `
    <h1 class="text-2xl font-semibold">Halaman tidak ditemukan</h1>
    <p class="mt-2">Alamat ini tidak ada di zone stok.</p>
  `,
})
export class NotFound {}
