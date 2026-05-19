import type { Delivery } from '@/types/entities'
import { computed, ref } from 'vue'
import { createDelivery, deleteDelivery, listDeliveries, updateDelivery } from '@/api/deliveries'

export function useDeliveries() {
  const items = ref<Delivery[]>([])
  const loading = ref(false)
  const error = ref<unknown>(null)

  const plannedCount = computed(() => items.value.filter((d) => d.status === 'planned').length)
  const receivedCount = computed(() => items.value.filter((d) => d.status === 'received').length)

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      items.value = await listDeliveries()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function create(payload: Omit<Delivery, 'id'>) {
    const created = await createDelivery(payload)
    items.value = [...items.value, created]
    return created
  }

  async function update(id: number, payload: Omit<Delivery, 'id'>) {
    const updated = await updateDelivery(id, payload)
    items.value = items.value.map((d) => (d.id === id ? updated : d))
    return updated
  }

  async function remove(id: number) {
    await deleteDelivery(id)
    items.value = items.value.filter((d) => d.id !== id)
  }

  return {
    items,
    loading,
    error,
    plannedCount,
    receivedCount,
    refresh,
    create,
    update,
    remove,
  }
}
