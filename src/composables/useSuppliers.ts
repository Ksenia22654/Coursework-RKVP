import type { Supplier } from '@/types/entities'
import { computed, ref } from 'vue'
import { createSupplier, deleteSupplier, listSuppliers, updateSupplier } from '@/api/suppliers'

export function useSuppliers() {
  const items = ref<Supplier[]>([])
  const loading = ref(false)
  const error = ref<unknown>(null)

  const averageRating = computed(() => {
    if (items.value.length === 0) return 0
    const sum = items.value.reduce((acc, s) => acc + (s.rating ?? 0), 0)
    return Math.round((sum / items.value.length) * 10) / 10
  })

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      items.value = await listSuppliers()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function create(payload: Omit<Supplier, 'id'>) {
    const created = await createSupplier(payload)
    items.value = [...items.value, created]
    return created
  }

  async function update(id: number, payload: Omit<Supplier, 'id'>) {
    const updated = await updateSupplier(id, payload)
    items.value = items.value.map((s) => (s.id === id ? updated : s))
    return updated
  }

  async function remove(id: number) {
    await deleteSupplier(id)
    items.value = items.value.filter((s) => s.id !== id)
  }

  return {
    items,
    loading,
    error,
    averageRating,
    refresh,
    create,
    update,
    remove,
  }
}
