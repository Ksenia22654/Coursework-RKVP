<template>
  <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div class="w-full md:max-w-md">
      <div class="text-sm font-medium">Поиск</div>
      <UiInput v-model="localQuery" placeholder="По имени или стране" />
    </div>

    <div class="flex items-center gap-2">
      <UiButton variant="secondary" type="button" @click="emit('refresh')">Обновить</UiButton>
      <UiButton type="button" @click="emit('create')">Добавить</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'

const props = defineProps<{ query: string }>()
const emit = defineEmits<{ (e: 'update:query', v: string): void; (e: 'create'): void; (e: 'refresh'): void }>()

const localQuery = computed({
  get: () => props.query,
  set: (v) => emit('update:query', v),
})
</script>
