<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
    <div>
      <div class="text-sm font-medium">Цена</div>
      <UiInput v-model="priceStr" type="number" />
      <div v-if="errors.price" class="mt-1 text-xs text-red-600">{{ errors.price }}</div>
    </div>

    <div>
      <div class="text-sm font-medium">Остаток</div>
      <UiInput v-model="stockStr" type="number" />
      <div v-if="errors.stock" class="mt-1 text-xs text-red-600">{{ errors.stock }}</div>
    </div>

    <label class="inline-flex items-center gap-2 text-sm md:col-span-2">
      <input type="checkbox" class="h-4 w-4" :checked="form.active" @change="onActive" />
      Активный товар
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UiInput from '@/components/ui/UiInput.vue'

const props = defineProps<{
  form: { price: number; stock: number; active: boolean }
  errors: Partial<Record<'price' | 'stock', string>>
}>()

const emit = defineEmits<{ (e: 'update:price', v: number): void; (e: 'update:stock', v: number): void; (e: 'update:active', v: boolean): void }>()

const priceStr = computed({
  get: () => String(props.form.price ?? 0),
  set: (v) => emit('update:price', Number(v)),
})

const stockStr = computed({
  get: () => String(props.form.stock ?? 0),
  set: (v) => emit('update:stock', Number(v)),
})

function onActive(e: Event) {
  emit('update:active', (e.target as HTMLInputElement).checked)
}
</script>
