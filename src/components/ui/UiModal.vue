<template>
  <div v-if="open" class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-black/40" @click="emit('close')" />
    <div class="absolute inset-0 flex items-center justify-center p-4">
      <div class="w-full max-w-xl rounded-lg bg-white shadow-lg">
        <div class="flex items-center justify-between border-b px-4 py-3">
          <div class="font-semibold">
            <slot name="title" />
          </div>
          <button class="text-gray-500 hover:text-gray-900" type="button" @click="emit('close')">✕</button>
        </div>
        <div class="px-4 py-4">
          <slot />
        </div>
        <div class="flex justify-end gap-2 border-t px-4 py-3">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()
</script>
