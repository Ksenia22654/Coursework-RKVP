<template>
  <div class="space-y-4">
    <div class="overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <div class="grid grid-cols-1 gap-6 p-6 lg:grid-cols-2 lg:items-center">
        <div>
          <div class="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200">
            Молодой бренд косметики
          </div>
          <div class="mt-3 text-3xl font-bold tracking-tight text-gray-900">Cosmetic Company DB</div>
          <div class="mt-2 text-gray-700">
            Учёт продукции, поставщиков и поставок — и витрина того, что мы создаём.
          </div>
          <div class="mt-4 flex flex-wrap gap-2">
            <RouterLink class="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800" to="/products">Перейти к товарам</RouterLink>
            <RouterLink class="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-gray-200 hover:bg-gray-50" to="/reports">Отчёты</RouterLink>
          </div>

          <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div class="rounded-xl bg-white/70 p-3 ring-1 ring-gray-200">
              <div class="text-xs text-gray-600">Формулы</div>
              <div class="mt-1 text-sm font-semibold text-gray-900">В работе лично мной</div>
            </div>
            <div class="rounded-xl bg-white/70 p-3 ring-1 ring-gray-200">
              <div class="text-xs text-gray-600">Производство</div>
              <div class="mt-1 text-sm font-semibold text-gray-900">Контроль качества</div>
            </div>
            <div class="rounded-xl bg-white/70 p-3 ring-1 ring-gray-200">
              <div class="text-xs text-gray-600">Бренд</div>
              <div class="mt-1 text-sm font-semibold text-gray-900">Рост и перспектива</div>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="absolute -inset-6 bg-gradient-to-tr from-rose-200/40 via-transparent to-amber-200/40 blur-2xl" />
          <div class="relative overflow-hidden rounded-2xl bg-white/70 ring-1 ring-gray-200">
            <img class="h-72 w-full object-cover sm:h-80" :src="founderPhotoUrl" alt="Основательница бренда" />
            <div class="p-4">
              <div class="text-sm font-semibold text-gray-900">Основательница бренда</div>
              <div class="mt-1 text-sm text-gray-700">
                Я создаю молодой и перспективный бренд, где в работе сошлись сразу несколько направлений: формулы, подбор сырья,
                стиль, упаковка, контроль качества, контент и продвижение. Во многие процессы я погружена лично — от идеи до
                финального результата. Текст можно подредактировать под твой стиль.
              </div>
            </div>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div v-for="(src, idx) in galleryImages" :key="idx" class="overflow-hidden rounded-xl bg-white/70 ring-1 ring-gray-200">
              <img class="h-28 w-full object-cover transition-transform duration-300 hover:scale-[1.03]" :src="src" alt="Фото бренда" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <UiAlert v-if="hasError" variant="danger">{{ errorText }}</UiAlert>

    <HomeKpiCards
      :products-count="products.items.value.length"
      :suppliers-count="suppliers.items.value.length"
      :deliveries-count="deliveries.items.value.length"
      :low-stock-count="lowStock.length"
    />

    <QuickActions />

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LowStockProducts :items="lowStock" :threshold="LOW_STOCK_THRESHOLD" />
      <RecentDeliveries :items="recentDeliveries" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import HomeKpiCards from '@/components/home/HomeKpiCards.vue'
import LowStockProducts from '@/components/home/LowStockProducts.vue'
import QuickActions from '@/components/home/QuickActions.vue'
import RecentDeliveries from '@/components/home/RecentDeliveries.vue'
import UiAlert from '@/components/ui/UiAlert.vue'
import { useDeliveries } from '@/composables/useDeliveries'
import { useProducts } from '@/composables/useProducts'
import { useSuppliers } from '@/composables/useSuppliers'

const founderPhotoUrl = '/images/minimalist_cosmetic_brand_photography_index_1.jpeg'
const galleryImages = [
  '/images/66239a1485de08d7c9d73f52e4ca2408.jpg',
  '/images/7590d1ff73b53804c3fb285b6332c89b.jpg',
  '/images/3e7bbf18da46221fc9b891e3f9cbcf57.jpg',
  '/images/7b7ce27d7ccce7bc27cdecd1a566c271.jpg',
  '/images/c0960c0e3775722edffaf7df5bd3f8d0.jpg',
  '/images/102e80d2a00f1417283bfd743d021a76.jpg',
]

const LOW_STOCK_THRESHOLD = 20

const products = useProducts()
const suppliers = useSuppliers()
const deliveries = useDeliveries()

const lowStock = computed(() => products.items.value.filter((p) => p.stock <= LOW_STOCK_THRESHOLD))
const recentDeliveries = computed(() => [...deliveries.items.value].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5))

const hasError = computed(() => Boolean(products.error.value || suppliers.error.value || deliveries.error.value))

const errorText = computed(() => {
  const e: any = products.error.value || suppliers.error.value || deliveries.error.value
  return typeof e?.message === 'string' ? e.message : 'Ошибка загрузки данных'
})

onMounted(() => {
  void products.refresh()
  void suppliers.refresh()
  void deliveries.refresh()
})
</script>
