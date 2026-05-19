<template>
  <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
    <div>
      <div class="text-sm font-medium">SKU</div>
      <UiInput v-model="form.sku" />
      <div v-if="errors.sku" class="mt-1 text-xs text-red-600">{{ errors.sku }}</div>
    </div>

    <div>
      <div class="text-sm font-medium">Ед. изм.</div>
      <UiInput v-model="form.unit" />
      <div v-if="errors.unit" class="mt-1 text-xs text-red-600">{{ errors.unit }}</div>
    </div>

    <div class="md:col-span-2">
      <div class="text-sm font-medium">Название</div>
      <UiInput v-model="form.name" />
      <div v-if="errors.name" class="mt-1 text-xs text-red-600">{{ errors.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import UiInput from '@/components/ui/UiInput.vue'

defineProps<{
  form: { sku: string; name: string; unit: string }
  errors: Partial<Record<'sku' | 'name' | 'unit', string>>
}>()
</script>
