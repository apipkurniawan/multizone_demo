<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-black/10 dark:border-white/15">
      <nav aria-label="Menu utama" class="flex gap-6 px-6 py-4"><ZoneMenu /></nav>
    </header>
    <main class="flex-1 px-6 py-10"><slot /></main>
    <footer class="border-t border-black/10 dark:border-white/15">
      <nav aria-label="Menu footer" class="flex gap-6 px-6 py-4 text-sm"><ZoneMenu /></nav>
    </footer>
  </div>
</template>
