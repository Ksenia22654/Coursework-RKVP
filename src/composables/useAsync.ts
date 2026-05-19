import { computed, ref } from 'vue'

export function useAsync<T>() {
  const data = ref<T | null>(null)
  const error = ref<unknown>(null)
  const loading = ref(false)

  const hasData = computed(() => data.value !== null)

  async function run(promiseFactory: () => Promise<T>) {
    loading.value = true
    error.value = null
    try {
      data.value = await promiseFactory()
      return data.value
    } catch (e) {
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    error,
    loading,
    hasData,
    run,
  }
}
