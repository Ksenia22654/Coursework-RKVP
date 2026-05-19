<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-4">
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Товаров</div>
      <div class="mt-1 text-2xl font-semibold">{{ productsCount }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Поставщиков</div>
      <div class="mt-1 text-2xl font-semibold">{{ suppliersCount }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Поставок (всего)</div>
      <div class="mt-1 text-2xl font-semibold">{{ deliveriesCount }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Товаров на исходе</div>
      <div class="mt-1 text-2xl font-semibold">{{ lowStockCount }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  productsCount: number
  suppliersCount: number
  deliveriesCount: number
  lowStockCount: number
}>()
</script>
