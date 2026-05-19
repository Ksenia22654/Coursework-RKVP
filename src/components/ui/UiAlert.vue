<template>
  <div class="rounded-md border px-3 py-2 text-sm" :class="variantClass">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ variant?: 'info' | 'danger' }>(), { variant: 'info' })

const variantClass = computed(() => {
  if (props.variant === 'danger') return 'border-red-200 bg-red-50 text-red-800'
  return 'border-blue-200 bg-blue-50 text-blue-800'
})
</script>
