<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <div class="font-semibold">Товары с низким остатком</div>
      <div class="text-xs text-gray-500">Порог: {{ threshold }}</div>
    </div>

    <UiTable>
      <template #head>
        <th class="px-3 py-2">SKU</th>
        <th class="px-3 py-2">Название</th>
        <th class="px-3 py-2">Остаток</th>
      </template>

      <template #body>
        <tr v-for="p in items" :key="p.id" class="border-t">
          <td class="px-3 py-2 font-mono text-xs">{{ p.sku }}</td>
          <td class="px-3 py-2">{{ p.name }}</td>
          <td class="px-3 py-2">
            <span class="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-700">{{ p.stock }}</span>
          </td>
        </tr>

        <tr v-if="items.length === 0" class="border-t">
          <td class="px-3 py-6 text-center text-gray-500" colspan="3">Нет товаров ниже порога</td>
        </tr>
      </template>
    </UiTable>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types/entities'
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{ items: Product[]; threshold: number }>()
</script>
