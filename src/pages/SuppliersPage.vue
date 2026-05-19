<template>
  <div class="space-y-4">
    <div>
      <div class="text-xl font-bold">Поставщики</div>
      <div class="mt-1 text-sm text-gray-600">Справочник поставщиков сырья и продукции</div>
    </div>

    <UiAlert v-if="suppliers.error.value" variant="danger">{{ errorText }}</UiAlert>

    <SupplierStats :total="suppliers.items.value.length" :avg="suppliers.averageRating.value" />

    <SupplierToolbar v-model:query="query" @create="openCreate" @refresh="suppliers.refresh" />

    <SupplierTable :items="filtered" @edit="openEdit" @delete="onDelete" />

    <SupplierFormModal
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
import type { Supplier } from '@/types/entities'
import SupplierFormModal from '@/components/suppliers/SupplierFormModal.vue'
import SupplierStats from '@/components/suppliers/SupplierStats.vue'
import SupplierTable from '@/components/suppliers/SupplierTable.vue'
import SupplierToolbar from '@/components/suppliers/SupplierToolbar.vue'
import UiAlert from '@/components/ui/UiAlert.vue'
import { useSuppliers } from '@/composables/useSuppliers'

const suppliers = useSuppliers()

const query = ref('')

const modalOpen = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const selected = ref<Supplier | null>(null)

const errorText = computed(() => {
  const e: any = suppliers.error.value
  return typeof e?.message === 'string' ? e.message : 'Ошибка загрузки данных'
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return suppliers.items.value.filter((s) => {
    if (!q) return true
    return s.name.toLowerCase().includes(q) || s.country.toLowerCase().includes(q)
  })
})

function openCreate() {
  modalMode.value = 'create'
  selected.value = null
  modalOpen.value = true
}

function openEdit(id: number) {
  const s = suppliers.items.value.find((x) => x.id === id) ?? null
  modalMode.value = 'edit'
  selected.value = s
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
}

async function onSubmit(payload: Omit<Supplier, 'id'>) {
  if (modalMode.value === 'create') {
    await suppliers.create(payload)
  } else if (selected.value) {
    await suppliers.update(selected.value.id, payload)
  }
  modalOpen.value = false
}

async function onDelete(id: number) {
  const s = suppliers.items.value.find((x) => x.id === id)
  const ok = window.confirm(`Удалить поставщика: ${s?.name ?? id}?`)
  if (!ok) return
  await suppliers.remove(id)
}

onMounted(() => {
  void suppliers.refresh()
})
</script>
