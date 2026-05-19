<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-3">
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Всего позиций</div>
      <div class="mt-1 text-2xl font-semibold">{{ total }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Активных</div>
      <div class="mt-1 text-2xl font-semibold">{{ active }}</div>
    </div>
    <div class="rounded-lg border bg-white p-4">
      <div class="text-xs text-gray-500">Суммарный остаток</div>
      <div class="mt-1 text-2xl font-semibold">{{ stock }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ total: number; active: number; stock: number }>()
</script>
