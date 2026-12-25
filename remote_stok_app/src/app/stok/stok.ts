import { Component, computed, signal } from '@angular/core';
import { injectStokData } from './stok-data';

@Component({
  selector: 'app-stok',
  host: { class: 'flex-1 px-6 py-10' },
  template: `
    <h1 class="text-2xl font-semibold">Stok</h1>
    @if (data) {
      <p class="mt-2">Halo, {{ data.username }}.</p>
      <p class="mt-2">Halaman ini dari zone remote_stok_app (Angular).</p>

      <label class="mt-6 flex w-fit items-center gap-2">
        <input type="checkbox" [checked]="hideEmpty()" (change)="hideEmpty.set(!hideEmpty())" />
        Sembunyikan stok kosong
      </label>

      <table class="mt-4 text-left">
        <thead>
          <tr>
            <th scope="col" class="pr-10 pb-2 font-semibold">Produk</th>
            <th scope="col" class="pb-2 font-semibold">Jumlah</th>
          </tr>
        </thead>
        <tbody>
          @for (item of items(); track item.nama) {
            <tr class="border-t border-black/10 dark:border-white/15">
              <td class="py-2 pr-10">{{ item.nama }}</td>
              <td class="py-2 tabular-nums">{{ item.jumlah }}</td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
})
export class Stok {
  protected readonly data = injectStokData();
  protected readonly hideEmpty = signal(false);
  protected readonly items = computed(() =>
    (this.data?.items ?? []).filter((item) => !this.hideEmpty() || item.jumlah > 0),
  );
}
