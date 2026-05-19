import type { Category } from '@/types/entities'
import { ref } from 'vue'
import { listCategories } from '@/api/categories'

export function useCategories() {
  const items = ref<Category[]>([])
  const loading = ref(false)
  const error = ref<unknown>(null)

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      items.value = await listCategories()
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    loading,
    error,
    refresh,
  }
}
