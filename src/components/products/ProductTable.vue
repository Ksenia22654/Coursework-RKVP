<template>
  <UiTable>
    <template #head>
      <th class="px-3 py-2">SKU</th>
      <th class="px-3 py-2">Название</th>
      <th class="px-3 py-2">Цена</th>
      <th class="px-3 py-2">Остаток</th>
      <th class="px-3 py-2">Активен</th>
      <th class="px-3 py-2 text-right">Действия</th>
    </template>

    <template #body>
      <tr v-for="p in items" :key="p.id" class="border-t">
        <td class="px-3 py-2 font-mono text-xs">{{ p.sku }}</td>
        <td class="px-3 py-2">{{ p.name }}</td>
        <td class="px-3 py-2">{{ p.price }}</td>
        <td class="px-3 py-2">{{ p.stock }}</td>
        <td class="px-3 py-2">
          <span
            class="inline-flex rounded-full px-2 py-0.5 text-xs"
            :class="p.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'"
          >
            {{ p.active ? 'да' : 'нет' }}
          </span>
        </td>
        <td class="px-3 py-2 text-right">
          <div class="inline-flex gap-2">
            <UiButton variant="secondary" type="button" @click="emit('edit', p.id)">Изм.</UiButton>
            <UiButton variant="danger" type="button" @click="emit('delete', p.id)">Удал.</UiButton>
          </div>
        </td>
      </tr>

      <tr v-if="items.length === 0" class="border-t">
        <td class="px-3 py-6 text-center text-gray-500" colspan="6">Нет данных</td>
      </tr>
    </template>
  </UiTable>
</template>

<script setup lang="ts">
import type { Product } from '@/types/entities'
import UiButton from '@/components/ui/UiButton.vue'
import UiTable from '@/components/ui/UiTable.vue'

defineProps<{ items: Product[] }>()
const emit = defineEmits<{ (e: 'edit', id: number): void; (e: 'delete', id: number): void }>()
</script>
