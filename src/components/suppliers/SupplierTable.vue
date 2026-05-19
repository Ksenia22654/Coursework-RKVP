<template>
  <UiTable>
    <template #head>
      <th class="px-3 py-2">Название</th>
      <th class="px-3 py-2">Страна</th>
      <th class="px-3 py-2">Email</th>
      <th class="px-3 py-2">Рейтинг</th>
      <th class="px-3 py-2 text-right">Действия</th>
    </template>

    <template #body>
      <tr v-for="s in items" :key="s.id" class="border-t">
        <td class="px-3 py-2">{{ s.name }}</td>
        <td class="px-3 py-2">{{ s.country }}</td>
        <td class="px-3 py-2">{{ s.email }}</td>
        <td class="px-3 py-2">{{ s.rating }}</td>
        <td class="px-3 py-2 text-right">
          <div class="inline-flex gap-2">
            <UiButton variant="secondary" type="button" @click="emit('edit', s.id)">Изм.</UiButton>
            <UiButton variant="danger" type="button" @click="emit('delete', s.id)">Удал.</UiButton>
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
import type { Supplier } from '@/types/entities'
import UiButton from '@/components/ui/UiButton.vue'
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{ items: Supplier[] }>()
const emit = defineEmits<{ (e: 'edit', id: number): void; (e: 'delete', id: number): void }>()
</script>
