<template>
  <div class="space-y-4">
    <div>
      <div class="text-xl font-bold">Поставки</div>
      <div class="mt-1 text-sm text-gray-600">Учёт планируемых и принятых поставок</div>
    </div>

    <UiAlert v-if="deliveries.error.value" variant="danger">{{ errorText }}</UiAlert>

    <DeliveryStats
      :total="deliveries.items.value.length"
      :planned="deliveries.plannedCount.value"
      :received="deliveries.receivedCount.value"
    />

    <DeliveryToolbar v-model:status="status" @create="openCreate" @refresh="deliveries.refresh" />

    <DeliveryTable :items="filtered" @edit="openEdit" @delete="onDelete" />

    <DeliveryFormModal
      :open="modalOpen"
      :mode="modalMode"
      :initial="selected"
      @close="closeModal"
      @submit="onSubmit"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { Delivery, DeliveryStatus } from '@/types/entities'
import DeliveryFormModal from '@/components/deliveries/DeliveryFormModal.vue'
import DeliveryStats from '@/components/deliveries/DeliveryStats.vue'
import DeliveryTable from '@/components/deliveries/DeliveryTable.vue'
import DeliveryToolbar from '@/components/deliveries/DeliveryToolbar.vue'
import UiAlert from '@/components/ui/UiAlert.vue'
import { useDeliveries } from '@/composables/useDeliveries'

const deliveries = useDeliveries()

const status = ref<'' | DeliveryStatus>('')

const modalOpen = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const selected = ref<Delivery | null>(null)

const errorText = computed(() => {
  const e: any = deliveries.error.value
  return typeof e?.message === 'string' ? e.message : 'Ошибка загрузки данных'
})

const filtered = computed(() => {
  if (!status.value) return deliveries.items.value
  return deliveries.items.value.filter((d) => d.status === status.value)
})

function openCreate() {
  modalMode.value = 'create'
  selected.value = null
  modalOpen.value = true
}

function openEdit(id: number) {
  const d = deliveries.items.value.find((x) => x.id === id) ?? null
  modalMode.value = 'edit'
  selected.value = d
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
}

async function onSubmit(payload: Omit<Delivery, 'id'>) {
  if (modalMode.value === 'create') {
    await deliveries.create(payload)
  } else if (selected.value) {
    await deliveries.update(selected.value.id, payload)
  }
  modalOpen.value = false
}

async function onDelete(id: number) {
  const ok = window.confirm(`Удалить поставку #${id}?`)
  if (!ok) return
  await deliveries.remove(id)
}

onMounted(() => {
  void deliveries.refresh()
})
</script>
