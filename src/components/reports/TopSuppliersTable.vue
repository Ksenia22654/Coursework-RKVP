<template>
  <div class="space-y-2">
    <div class="font-semibold">Топ поставщиков по сумме закупок</div>

    <UiTable>
      <template #head>
        <th class="px-3 py-2">Поставщик</th>
        <th class="px-3 py-2">Страна</th>
        <th class="px-3 py-2">Сумма</th>
        <th class="px-3 py-2">Поставок</th>
      </template>

      <template #body>
        <tr v-for="row in rows" :key="row.supplierId" class="border-t">
          <td class="px-3 py-2">{{ row.name }}</td>
          <td class="px-3 py-2">{{ row.country }}</td>
          <td class="px-3 py-2">{{ row.total }}</td>
          <td class="px-3 py-2">{{ row.count }}</td>
        </tr>

        <tr v-if="rows.length === 0" class="border-t">
          <td class="px-3 py-6 text-center text-gray-500" colspan="4">Нет данных</td>
        </tr>
      </template>
    </UiTable>
  </div>
</template>

<script setup lang="ts">
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{
  rows: Array<{ supplierId: number; name: string; country: string; total: number; count: number }>
}>()
</script>
