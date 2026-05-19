<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Поставок (фильтр)</div>
      <div class="mt-1 text-2xl font-semibold">{{ deliveries }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Позиций (сумма qty)</div>
      <div class="mt-1 text-2xl font-semibold">{{ itemsQty }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Сумма закупок</div>
      <div class="mt-1 text-2xl font-semibold">{{ totalCost }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Уникальных поставщиков</div>
      <div class="mt-1 text-2xl font-semibold">{{ suppliers }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ deliveries: number; itemsQty: number; totalCost: number; suppliers: number }>()
</script>
