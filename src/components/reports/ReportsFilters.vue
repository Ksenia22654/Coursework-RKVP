<template>
  <div class="rounded-lg border bg-white p-4">
    <div class="font-semibold">Фильтры</div>
    <div class="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
      <div>
        <div class="text-sm font-medium">Дата от</div>
        <UiInput v-model="fromLocal" type="date" />
      </div>
      <div>
        <div class="text-sm font-medium">Дата до</div>
        <UiInput v-model="toLocal" type="date" />
      </div>
      <div>
        <div class="text-sm font-medium">Статус</div>
        <select
          class="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F19CBB] focus:ring-2 focus:ring-[#F19CBB]/30"
          :value="status"
          @change="onStatus"
        >
          <option value="">Все</option>
          <option value="planned">planned</option>
          <option value="received">received</option>
          <option value="canceled">canceled</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UiInput from '@/components/ui/UiInput.vue'

const props = defineProps<{ from: string; to: string; status: '' | 'planned' | 'received' | 'canceled' }>()
const emit = defineEmits<{
  (e: 'update:from', v: string): void
  (e: 'update:to', v: string): void
  (e: 'update:status', v: '' | 'planned' | 'received' | 'canceled'): void
}>()

const fromLocal = computed({
  get: () => props.from,
  set: (v) => emit('update:from', v),
})

const toLocal = computed({
  get: () => props.to,
  set: (v) => emit('update:to', v),
})

function onStatus(e: Event) {
  emit('update:status', (e.target as HTMLSelectElement).value as any)
}
</script>
