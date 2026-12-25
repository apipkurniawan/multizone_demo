import type { StokItem } from '../app/stok/stok-data';

// Data contoh. Untuk aplikasi sungguhan, ambil dari database di sini.
export function getStok(): StokItem[] {
  return [
    { nama: 'Laptop', jumlah: 12 },
    { nama: 'Monitor', jumlah: 5 },
    { nama: 'Keyboard', jumlah: 0 },
  ];
}
