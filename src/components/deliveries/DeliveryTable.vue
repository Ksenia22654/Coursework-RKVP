<template>
  <UiTable>
    <template #head>
      <th class="px-3 py-2">Дата</th>
      <th class="px-3 py-2">Поставщик (ID)</th>
      <th class="px-3 py-2">Статус</th>
      <th class="px-3 py-2">Позиций</th>
      <th class="px-3 py-2 text-right">Действия</th>
    </template>

    <template #body>
      <tr v-for="d in items" :key="d.id" class="border-t">
        <td class="px-3 py-2">{{ d.date }}</td>
        <td class="px-3 py-2">{{ d.supplierId }}</td>
        <td class="px-3 py-2">
          <span class="inline-flex rounded-full px-2 py-0.5 text-xs" :class="statusClass(d.status)">{{ d.status }}</span>
        </td>
        <td class="px-3 py-2">{{ d.items.length }}</td>
        <td class="px-3 py-2 text-right">
          <div class="inline-flex gap-2">
            <UiButton variant="secondary" type="button" @click="emit('edit', d.id)">Изм.</UiButton>
            <UiButton variant="danger" type="button" @click="emit('delete', d.id)">Удал.</UiButton>
          </div>
        </td>
      </tr>

      <tr v-if="items.length === 0" class="border-t">
        <td class="px-3 py-6 text-center text-gray-500" colspan="5">Нет данных</td>
      </tr>
    </template>
  </UiTable>
</template>

<script setup lang="ts">
import type { Delivery, DeliveryStatus } from '@/types/entities'
import UiButton from '@/components/ui/UiButton.vue'
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{ items: Delivery[] }>()
const emit = defineEmits<{ (e: 'edit', id: number): void; (e: 'delete', id: number): void }>()

function statusClass(s: DeliveryStatus) {
  if (s === 'received') return 'bg-green-100 text-green-700'
  if (s === 'canceled') return 'bg-red-100 text-red-700'
  return 'bg-yellow-100 text-yellow-700'
}
</script>
