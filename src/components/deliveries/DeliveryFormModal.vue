<template>
  <UiModal :open="open" @close="emit('close')">
    <template #title>
      {{ mode === 'create' ? 'Добавить поставку' : 'Редактировать поставку' }}
    </template>

    <div class="space-y-4">
      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div class="text-sm font-medium">Дата</div>
          <UiInput v-model="form.date" type="date" />
          <div v-if="errors.date" class="mt-1 text-xs text-red-600">{{ errors.date }}</div>
        </div>

        <div>
          <div class="text-sm font-medium">Статус</div>
          <select
            class="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F19CBB] focus:ring-2 focus:ring-[#F19CBB]/30"
            v-model="form.status"
          >
            <option value="planned">planned</option>
            <option value="received">received</option>
            <option value="canceled">canceled</option>
          </select>
        </div>

        <div>
          <div class="text-sm font-medium">Поставщик (ID)</div>
          <UiInput v-model="supplierIdStr" type="number" />
          <div v-if="errors.supplierId" class="mt-1 text-xs text-red-600">{{ errors.supplierId }}</div>
        </div>
      </div>

      <div class="rounded-lg border bg-gray-50 p-3">
        <div class="text-sm font-semibold">Позиция поставки (1 строка для демонстрации)</div>
        <div class="mt-2 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div>
            <div class="text-sm font-medium">Product ID</div>
            <UiInput v-model="itemProductIdStr" type="number" />
            <div v-if="errors.productId" class="mt-1 text-xs text-red-600">{{ errors.productId }}</div>
          </div>
          <div>
            <div class="text-sm font-medium">Qty</div>
            <UiInput v-model="itemQtyStr" type="number" />
            <div v-if="errors.qty" class="mt-1 text-xs text-red-600">{{ errors.qty }}</div>
          </div>
          <div>
            <div class="text-sm font-medium">Purchase price</div>
            <UiInput v-model="itemPriceStr" type="number" />
            <div v-if="errors.purchasePrice" class="mt-1 text-xs text-red-600">{{ errors.purchasePrice }}</div>
          </div>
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
import type { Delivery } from '@/types/entities'
import UiAlert from '@/components/ui/UiAlert.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiModal from '@/components/ui/UiModal.vue'

const props = defineProps<{ open: boolean; mode: 'create' | 'edit'; initial?: Delivery | null }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'submit', payload: Omit<Delivery, 'id'>): Promise<void> | void }>()

const form = reactive({ date: '', status: 'planned' as Delivery['status'], supplierId: 1 })
const item = reactive({ productId: 1, qty: 1, purchasePrice: 0 })

const errors = reactive<Partial<Record<'date' | 'supplierId' | 'productId' | 'qty' | 'purchasePrice', string>>>({})

const submitting = ref(false)
const submitError = ref<string | null>(null)

const supplierIdStr = computed({
  get: () => String(form.supplierId ?? 0),
  set: (v) => (form.supplierId = Number(v)),
})

const itemProductIdStr = computed({
  get: () => String(item.productId ?? 0),
  set: (v) => (item.productId = Number(v)),
})

const itemQtyStr = computed({
  get: () => String(item.qty ?? 0),
  set: (v) => (item.qty = Number(v)),
})

const itemPriceStr = computed({
  get: () => String(item.purchasePrice ?? 0),
  set: (v) => (item.purchasePrice = Number(v)),
})

function resetFromInitial() {
  const d = props.initial
  form.date = d?.date ?? ''
  form.status = (d?.status ?? 'planned') as any
  form.supplierId = d?.supplierId ?? 1

  const first = d?.items?.[0]
  item.productId = first?.productId ?? 1
  item.qty = first?.qty ?? 1
  item.purchasePrice = first?.purchasePrice ?? 0

  submitError.value = null
  Object.keys(errors).forEach((k) => delete (errors as any)[k])
}

watch(
  () => [props.open, props.initial] as const,
  () => {
    if (props.open) resetFromInitial()
  },
)

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete (errors as any)[k])

  if (!form.date) errors.date = 'Дата обязательна'
  if (!Number.isInteger(form.supplierId) || form.supplierId <= 0) errors.supplierId = 'Нужен ID поставщика'

  if (!Number.isInteger(item.productId) || item.productId <= 0) errors.productId = 'Нужен ID продукта'
  if (!Number.isInteger(item.qty) || item.qty <= 0) errors.qty = 'Количество должно быть > 0'
  if (!Number.isFinite(item.purchasePrice) || item.purchasePrice < 0) errors.purchasePrice = 'Цена должна быть >= 0'

  return Object.keys(errors).length === 0
}

async function onSubmit() {
  submitError.value = null
  if (!validate()) return

  const payload: Omit<Delivery, 'id'> = {
    supplierId: form.supplierId,
    date: form.date,
    status: form.status,
    items: [{ productId: item.productId, qty: item.qty, purchasePrice: item.purchasePrice }],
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
