<template>
  <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div class="w-full md:max-w-md">
      <div class="text-sm font-medium">Фильтр по статусу</div>
      <select
        class="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F19CBB] focus:ring-2 focus:ring-[#F19CBB]/30"
        :value="status"
        @change="onChange"
      >
        <option value="">Все</option>
        <option value="planned">planned</option>
        <option value="received">received</option>
        <option value="canceled">canceled</option>
      </select>
    </div>

    <div class="flex items-center gap-2">
      <UiButton variant="secondary" type="button" @click="emit('refresh')">Обновить</UiButton>
      <UiButton type="button" @click="emit('create')">Добавить</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import UiButton from '@/components/ui/UiButton.vue'

defineProps<{ status: '' | 'planned' | 'received' | 'canceled' }>()
const emit = defineEmits<{ (e: 'update:status', v: '' | 'planned' | 'received' | 'canceled'): void; (e: 'create'): void; (e: 'refresh'): void }>()

function onChange(e: Event) {
  emit('update:status', (e.target as HTMLSelectElement).value as any)
}
</script>
