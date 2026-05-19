<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Всего поставок</div>
      <div class="mt-1 text-2xl font-semibold">{{ total }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Запланировано</div>
      <div class="mt-1 text-2xl font-semibold">{{ planned }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Принято</div>
      <div class="mt-1 text-2xl font-semibold">{{ received }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ total: number; planned: number; received: number }>()
</script>
