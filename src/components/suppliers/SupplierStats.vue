<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Всего поставщиков</div>
      <div class="mt-1 text-2xl font-semibold">{{ total }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Средний рейтинг</div>
      <div class="mt-1 text-2xl font-semibold">{{ avg }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ total: number; avg: number }>()
</script>
