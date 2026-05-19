<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
    :class="variantClass"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'danger'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
  },
)

const variantClass = computed(() => {
  if (props.variant === 'secondary') return 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50'
  if (props.variant === 'danger') return 'bg-red-600 text-white hover:bg-red-700'
  return 'bg-[#F19CBB] text-white hover:bg-[#E88FB1]'
})
</script>
