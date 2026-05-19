<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <div class="font-semibold">Последние поставки</div>
      <div class="text-xs text-gray-500">Показано: {{ items.length }}</div>
    </div>

    <UiTable>
      <template #head>
        <th class="px-3 py-2">Дата</th>
        <th class="px-3 py-2">Поставщик (ID)</th>
        <th class="px-3 py-2">Статус</th>
        <th class="px-3 py-2">Позиций</th>
      </template>

      <template #body>
        <tr v-for="d in items" :key="d.id" class="border-t">
          <td class="px-3 py-2">{{ d.date }}</td>
          <td class="px-3 py-2">{{ d.supplierId }}</td>
          <td class="px-3 py-2">{{ d.status }}</td>
          <td class="px-3 py-2">{{ d.items.length }}</td>
        </tr>

        <tr v-if="items.length === 0" class="border-t">
          <td class="px-3 py-6 text-center text-gray-500" colspan="4">Нет данных</td>
        </tr>
      </template>
    </UiTable>
  </div>
</template>

<script setup lang="ts">
import type { Delivery } from '@/types/entities'
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{ items: Delivery[] }>()
</script>
