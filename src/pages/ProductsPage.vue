<template>
  <div class="space-y-4">
    <div class="flex items-start justify-between gap-4">
      <div>
        <div class="text-xl font-bold">Продукция</div>
        <div class="mt-1 text-sm text-gray-600">
          Управление товарами косметической компании
        </div>
      </div>
    </div>

    <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white/70 ring-1 ring-gray-100">
      <div class="grid grid-cols-1 gap-6 p-6 lg:grid-cols-2 lg:items-center">
        <div class="overflow-hidden rounded-2xl ring-1 ring-gray-200 bg-white">
          <img class="h-72 w-full object-cover sm:h-80" :src="productStoryImage1" alt="Косметическая продукция" />
        </div>
        <div>
          <div class="text-2xl font-bold tracking-tight text-gray-900">Формулы, которые работают каждый день</div>
          <div class="mt-2 text-sm text-gray-700">
            Мы проектируем продукты так, чтобы они решали конкретные задачи кожи и волос: увлажнение, восстановление барьера,
            смягчение, поддержка сияния и комфорт после очищения. В составе — функциональные компоненты в рабочих концентрациях,
            а ощущения продуманы так же тщательно, как и эффективность.
          </div>
          <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="rounded-xl bg-white/70 p-3 ring-1 ring-gray-200">
              <div class="text-xs text-gray-600">Подход</div>
              <div class="mt-1 text-sm font-semibold text-gray-900">Польза + комфорт текстуры</div>
            </div>
            <div class="rounded-xl bg-white/70 p-3 ring-1 ring-gray-200">
              <div class="text-xs text-gray-600">Состав</div>
              <div class="mt-1 text-sm font-semibold text-gray-900">Совместимость ингредиентов</div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-6 border-t border-gray-200 p-6 lg:grid-cols-2 lg:items-center">
        <div class="order-2 lg:order-1">
          <div class="text-2xl font-bold tracking-tight text-gray-900">Контроль качества и мини-исследования</div>
          <div class="mt-2 text-sm text-gray-700">
            Перед тем как продукт попадёт в каталог, мы проверяем стабильность и удобство использования: как ведёт себя эмульсия
            со временем, не расслаивается ли, как меняется аромат, комфортно ли ощущается на коже. Оцениваем pH,
            совместимость с упаковкой и собираем обратную связь от небольших тест-групп.
          </div>
          <div class="mt-3 text-sm text-gray-700">
            Итог — предсказуемый результат: продукт работает мягко, а эффект накапливается при регулярном применении.
          </div>
        </div>
        <div class="order-1 lg:order-2 overflow-hidden rounded-2xl ring-1 ring-gray-200 bg-white">
          <img class="h-72 w-full object-cover sm:h-80" :src="productStoryImage2" alt="Качество и исследования" />
        </div>
      </div>
    </div>

    <UiAlert v-if="products.error.value" variant="danger">{{ errorText }}</UiAlert>

    <ProductStats :total="products.items.value.length" :active="products.activeCount.value" :stock="products.totalStock.value" />

    <ProductToolbar
      v-model:query="query"
      v-model:onlyActive="onlyActive"
      @create="openCreate"
      @refresh="products.refresh"
    />

    <ProductTable :items="filtered" @edit="openEdit" @delete="onDelete" />

    <ProductFormModal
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
import type { Product } from '@/types/entities'
import ProductFormModal from '@/components/products/ProductFormModal.vue'
import ProductStats from '@/components/products/ProductStats.vue'
import ProductTable from '@/components/products/ProductTable.vue'
import ProductToolbar from '@/components/products/ProductToolbar.vue'
import UiAlert from '@/components/ui/UiAlert.vue'
import { useProducts } from '@/composables/useProducts'

const products = useProducts()

const productStoryImage1 = new URL('../../images/3ed1752305104731f27945f86daeb1c4.jpg', import.meta.url).href
const productStoryImage2 = new URL('../../images/0500e8d4237206d2ade56fe8f719be36.webp', import.meta.url).href

const query = ref('')
const onlyActive = ref(false)

const modalOpen = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const selected = ref<Product | null>(null)

const errorText = computed(() => {
  const e: any = products.error.value
  return typeof e?.message === 'string' ? e.message : 'Ошибка загрузки данных'
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return products.items.value
    .filter((p) => (onlyActive.value ? p.active : true))
    .filter((p) => {
      if (!q) return true
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    })
})

function openCreate() {
  modalMode.value = 'create'
  selected.value = null
  modalOpen.value = true
}

function openEdit(id: number) {
  const p = products.items.value.find((x) => x.id === id) ?? null
  modalMode.value = 'edit'
  selected.value = p
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
}

async function onSubmit(payload: Omit<Product, 'id'>) {
  if (modalMode.value === 'create') {
    await products.create(payload)
  } else if (selected.value) {
    await products.update(selected.value.id, payload)
  }
  modalOpen.value = false
}

async function onDelete(id: number) {
  const p = products.items.value.find((x) => x.id === id)
  const ok = window.confirm(`Удалить товар: ${p?.name ?? id}?`)
  if (!ok) return
  await products.remove(id)
}

onMounted(() => {
  void products.refresh()
})
</script>
