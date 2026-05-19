<template>
  <UiModal :open="open" @close="emit('close')">
    <template #title>
      {{ mode === 'create' ? 'Добавить поставщика' : 'Редактировать поставщика' }}
    </template>

    <div class="space-y-3">
      <div>
        <div class="text-sm font-medium">Название</div>
        <UiInput v-model="form.name" />
        <div v-if="errors.name" class="mt-1 text-xs text-red-600">{{ errors.name }}</div>
      </div>

      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div class="text-sm font-medium">Страна</div>
          <UiInput v-model="form.country" />
          <div v-if="errors.country" class="mt-1 text-xs text-red-600">{{ errors.country }}</div>
        </div>

        <div>
          <div class="text-sm font-medium">Рейтинг (0-5)</div>
          <UiInput v-model="ratingStr" type="number" />
          <div v-if="errors.rating" class="mt-1 text-xs text-red-600">{{ errors.rating }}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div>
          <div class="text-sm font-medium">Email</div>
          <UiInput v-model="form.email" />
          <div v-if="errors.email" class="mt-1 text-xs text-red-600">{{ errors.email }}</div>
        </div>

        <div>
          <div class="text-sm font-medium">Телефон</div>
          <UiInput v-model="form.phone" />
          <div v-if="errors.phone" class="mt-1 text-xs text-red-600">{{ errors.phone }}</div>
        </div>
      </div>

      <UiAlert v-if="submitError" variant="danger">{{ submitError }}</UiAlert>
    </div>

    <template #actions>
      <UiButton variant="secondary" type="button" :disabled="submitting" @click="emit('close')">Отмена</UiButton>
      <UiButton type="button" :disabled="submitting" @click="onSubmit">Сохранить</UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import type { Supplier } from '@/types/entities'
import UiAlert from '@/components/ui/UiAlert.vue'
import UiButton from '@/components/ui/UiButton.vue'
import UiInput from '@/components/ui/UiInput.vue'
import UiModal from '@/components/ui/UiModal.vue'

const props = defineProps<{ open: boolean; mode: 'create' | 'edit'; initial?: Supplier | null }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'submit', payload: Omit<Supplier, 'id'>): Promise<void> | void }>()

const form = reactive({ name: '', country: '', email: '', phone: '', rating: 0 })
const errors = reactive<Partial<Record<'name' | 'country' | 'email' | 'phone' | 'rating', string>>>({})

const submitting = ref(false)
const submitError = ref<string | null>(null)

const ratingStr = computed({
  get: () => String(form.rating ?? 0),
  set: (v) => (form.rating = Number(v)),
})

function resetFromInitial() {
  const s = props.initial
  form.name = s?.name ?? ''
  form.country = s?.country ?? ''
  form.email = s?.email ?? ''
  form.phone = s?.phone ?? ''
  form.rating = s?.rating ?? 0

  submitError.value = null
  Object.keys(errors).forEach((k) => delete (errors as any)[k])
}

watch(
  () => [props.open, props.initial] as const,
  () => {
    if (props.open) resetFromInitial()
  },
)

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete (errors as any)[k])

  if (!form.name.trim()) errors.name = 'Название обязательно'
  if (!form.country.trim()) errors.country = 'Страна обязательна'

  if (!form.email.trim() || !form.email.includes('@')) errors.email = 'Нужен корректный email'
  if (!form.phone.trim()) errors.phone = 'Телефон обязателен'

  if (!Number.isFinite(form.rating) || form.rating < 0 || form.rating > 5) errors.rating = 'Рейтинг должен быть 0..5'

  return Object.keys(errors).length === 0
}

async function onSubmit() {
  submitError.value = null
  if (!validate()) return

  submitting.value = true
  try {
    await emit('submit', {
      name: form.name.trim(),
      country: form.country.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      rating: form.rating,
    })
  } catch (e: any) {
    submitError.value = typeof e?.message === 'string' ? e.message : 'Ошибка сохранения'
  } finally {
    submitting.value = false
  }
}
</script>
