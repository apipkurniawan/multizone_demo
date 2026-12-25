<script setup lang="ts">
// Saat render di server, data diambil langsung lalu dititipkan di HTML.
const { data, error } = await useFetch("/api/promo");
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500, fatal: true });

const activeOnly = ref(false);
const items = computed(() =>
  (data.value?.items ?? []).filter((item) => !activeOnly.value || item.aktif),
);
</script>

<template>
  <div v-if="data">
    <h1 class="text-2xl font-semibold">Promo</h1>
    <p class="mt-2">Halo, {{ data.username }}.</p>
    <p class="mt-2">Halaman ini dari zone remote_promo_app (Vue).</p>

    <label class="mt-6 flex w-fit items-center gap-2">
      <input v-model="activeOnly" type="checkbox" />
      Hanya promo aktif
    </label>

    <table class="mt-4 text-left">
      <thead>
        <tr>
          <th scope="col" class="pr-10 pb-2 font-semibold">Promo</th>
          <th scope="col" class="pr-10 pb-2 font-semibold">Diskon</th>
          <th scope="col" class="pb-2 font-semibold">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in items"
          :key="item.nama"
          class="border-t border-black/10 dark:border-white/15"
        >
          <td class="py-2 pr-10">{{ item.nama }}</td>
          <td class="py-2 pr-10 tabular-nums">{{ item.diskon }}%</td>
          <td class="py-2">{{ item.aktif ? "Aktif" : "Berakhir" }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
