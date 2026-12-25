import { Routes } from '@angular/router';
import { NotFound } from './not-found';
import { Stok } from './stok/stok';

// Semua alamat di sini relatif terhadap /stok/ (baseHref di angular.json).
export const routes: Routes = [
  { path: '', pathMatch: 'full', title: 'Stok', component: Stok },
  { path: '**', title: 'Halaman tidak ditemukan', component: NotFound },
];
