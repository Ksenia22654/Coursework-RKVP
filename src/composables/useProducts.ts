import type { Product } from '@/types/entities'
import { computed, ref } from 'vue'
import { createProduct, deleteProduct, listProducts, updateProduct } from '@/api/products'

export function useProducts() {
  const items = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<unknown>(null)

  const activeCount = computed(() => items.value.filter((p) => p.active).length)
  const totalStock = computed(() => items.value.reduce((acc, p) => acc + (p.stock ?? 0), 0))

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      items.value = await listProducts()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  async function create(payload: Omit<Product, 'id'>) {
    const created = await createProduct(payload)
    items.value = [...items.value, created]
    return created
  }

  async function update(id: number, payload: Omit<Product, 'id'>) {
    const updated = await updateProduct(id, payload)
    items.value = items.value.map((p) => (p.id === id ? updated : p))
    return updated
  }

  async function remove(id: number) {
    await deleteProduct(id)
    items.value = items.value.filter((p) => p.id !== id)
  }

  return {
    items,
    loading,
    error,
    activeCount,
    totalStock,
    refresh,
    create,
    update,
    remove,
  }
}
