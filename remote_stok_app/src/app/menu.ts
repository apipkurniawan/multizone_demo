import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// routerLink untuk halaman di zone ini, href untuk halaman di zone lain.
@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  host: { class: 'contents' },
  template: `
    <a href="/dashboard" class="hover:underline">Dashboard</a>
    <a href="/produk" class="hover:underline">Produk</a>
    <a href="/laporan" class="hover:underline">Laporan</a>
    <a routerLink="/" class="hover:underline">Stok</a>
    <a href="/promo" class="hover:underline">Promo</a>
  `,
})
export class Menu {}
