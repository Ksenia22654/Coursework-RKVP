<template>
  <UiModal :open="open" @close="emit('close')">
    <template #title>
      {{ mode === 'create' ? 'Добавить товар' : 'Редактировать товар' }}
    </template>

    <div class="space-y-4">
      <div class="flex gap-2">
        <button
          type="button"
          class="rounded-md border px-3 py-1.5 text-sm"
          :class="section === 'basic' ? 'bg-[#FDF0F6] border-[#F7C0D4] text-[#A33D61]' : 'bg-white border-gray-200'"
          @click="section = 'basic'"
        >
          Основное
        </button>
        <button
          type="button"
          class="rounded-md border px-3 py-1.5 text-sm"
          :class="section === 'stock' ? 'bg-[#FDF0F6] border-[#F7C0D4] text-[#A33D61]' : 'bg-white border-gray-200'"
          @click="section = 'stock'"
        >
          Цена/остаток
        </button>
      </div>

      <component
        :is="ProductFormSectionBasic"
        v-if="section === 'basic'"
        :form="basicForm"
        :errors="errors"
      />

      <component
        :is="ProductFormSectionStockPrice"
        v-else
        :form="stockForm"
        :errors="errors"
        @update:price="(v: number) => (stockForm.price = v)"
        @update:stock="(v: number) => (stockForm.stock = v)"
        @update:active="(v: boolean) => (stockForm.active = v)"
      />

      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div class="text-sm font-medium">Категория (ID)</div>
          <UiInput v-model="categoryIdStr" type="number" />
          <div v-if="errors.categoryId" class="mt-1 text-xs text-red-600">{{ errors.categoryId }}</div>
        </div>

        <div>
          <div class="text-sm font-medium">Поставщик (ID)</div>
          <UiInput v-model="supplierIdStr" type="number" />
          <div v-if="errors.supplierId" class="mt-1 text-xs text-red-600">{{ errors.supplierId }}</div>
        </div>
      </div>

      <UiAlert v-if="submitError" variant="danger">{{ submitError }}</UiAlert>
    </div>

    <template #actions>
      <UiButton variant="secondary" type="button" :disabled="submitting" @click="emit('close')">Отмена</UiButton>
      <UiButton type="button" :disabled="submitting" @click="onSubmit">Сохранить</UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import type { Product } from '@/types/entities'
import UiAlert from '@/components/ui/UiAlert.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiModal from '@/components/ui/UiModal.vue'
import ProductFormSectionBasic from './forms/ProductFormSectionBasic.vue'
import ProductFormSectionStockPrice from './forms/ProductFormSectionStockPrice.vue'

const props = defineProps<{ open: boolean; mode: 'create' | 'edit'; initial?: Product | null }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'submit', payload: Omit<Product, 'id'>): Promise<void> | void }>()

const section = ref<'basic' | 'stock'>('basic')

const basicForm = reactive({ sku: '', name: '', unit: 'шт' })
const stockForm = reactive({ price: 0, stock: 0, active: true })
const refsForm = reactive({ categoryId: 1, supplierId: 1 })

const errors = reactive<Partial<Record<'sku' | 'name' | 'unit' | 'price' | 'stock' | 'categoryId' | 'supplierId', string>>>({})

const submitting = ref(false)
const submitError = ref<string | null>(null)

const categoryIdStr = computed({
  get: () => String(refsForm.categoryId ?? 0),
  set: (v) => (refsForm.categoryId = Number(v)),
})

const supplierIdStr = computed({
  get: () => String(refsForm.supplierId ?? 0),
  set: (v) => (refsForm.supplierId = Number(v)),
})

function resetFromInitial() {
  const p = props.initial
  basicForm.sku = p?.sku ?? ''
  basicForm.name = p?.name ?? ''
  basicForm.unit = p?.unit ?? 'шт'

  stockForm.price = p?.price ?? 0
  stockForm.stock = p?.stock ?? 0
  stockForm.active = p?.active ?? true

  refsForm.categoryId = p?.categoryId ?? 1
  refsForm.supplierId = p?.supplierId ?? 1

  submitError.value = null
  Object.keys(errors).forEach((k) => delete (errors as any)[k])
  section.value = 'basic'
}

watch(
  () => [props.open, props.initial] as const,
  () => {
    if (props.open) resetFromInitial()
  },
)

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete (errors as any)[k])

  if (!basicForm.sku.trim()) errors.sku = 'SKU обязателен'
  if (!basicForm.name.trim()) errors.name = 'Название обязательно'
  if (!basicForm.unit.trim()) errors.unit = 'Ед. изм. обязательна'

  if (!Number.isFinite(stockForm.price) || stockForm.price < 0) errors.price = 'Цена должна быть >= 0'
  if (!Number.isInteger(stockForm.stock) || stockForm.stock < 0) errors.stock = 'Остаток должен быть целым >= 0'

  if (!Number.isInteger(refsForm.categoryId) || refsForm.categoryId <= 0) errors.categoryId = 'Нужен ID категории'
  if (!Number.isInteger(refsForm.supplierId) || refsForm.supplierId <= 0) errors.supplierId = 'Нужен ID поставщика'

  return Object.keys(errors).length === 0
}

async function onSubmit() {
  submitError.value = null
  if (!validate()) return

  const payload: Omit<Product, 'id'> = {
    sku: basicForm.sku.trim(),
    name: basicForm.name.trim(),
    unit: basicForm.unit.trim(),
    price: stockForm.price,
    stock: stockForm.stock,
    active: stockForm.active,
    categoryId: refsForm.categoryId,
    supplierId: refsForm.supplierId,
  }

  submitting.value = true
  try {
    await emit('submit', payload)
  } catch (e: any) {
    submitError.value = typeof e?.message === 'string' ? e.message : 'Ошибка сохранения'
  } finally {
    submitting.value = false
  }
}
</script>
