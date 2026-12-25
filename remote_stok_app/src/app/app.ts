import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './menu';

@Component({
  selector: 'app-root',
  imports: [Menu, RouterOutlet],
  host: { class: 'flex min-h-screen flex-col' },
  template: `
    <header class="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" class="flex gap-6 px-6 py-4"><app-menu /></nav>
    </header>
    <main class="flex flex-1 flex-col">
      <router-outlet />
    </main>
    <footer class="border-t border-black/10 dark:border-white/15">
      <nav aria-label="Menu footer" class="flex gap-6 px-6 py-4 text-sm"><app-menu /></nav>
    </footer>
  `,
})
export class App {}
