<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const notFound = computed(() => props.error.statusCode === 404);
</script>

<template>
  <ZoneLayout>
    <h1 class="text-2xl font-semibold">
      {{ notFound ? "Halaman tidak ditemukan" : "Terjadi kesalahan" }}
    </h1>
    <p class="mt-2">
      {{ notFound ? "Alamat ini tidak ada di zone promo." : "Coba lagi beberapa saat lagi." }}
    </p>
  </ZoneLayout>
</template>
