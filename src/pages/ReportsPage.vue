<template>
  <div class="space-y-4">
    <div>
      <div class="text-xl font-bold">Отчёты</div>
      <div class="mt-1 text-sm text-gray-600">Агрегация данных по поставкам и складу</div>
    </div>

    <ReportsFilters v-model:from="from" v-model:to="to" v-model:status="status" />

    <ReportsSummary
      :deliveries="filteredDeliveries.length"
      :items-qty="totalQty"
      :total-cost="totalCost"
      :suppliers="uniqueSuppliers"
    />

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <TopSuppliersTable :rows="topSuppliers" />
      <LowStockProducts :items="lowStock" :threshold="LOW_STOCK_THRESHOLD" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { DeliveryStatus } from '@/types/entities'
import LowStockProducts from '@/components/home/LowStockProducts.vue'
import ReportsFilters from '@/components/reports/ReportsFilters.vue'
import ReportsSummary from '@/components/reports/ReportsSummary.vue'
import TopSuppliersTable from '@/components/reports/TopSuppliersTable.vue'
import { useDeliveries } from '@/composables/useDeliveries'
import { useProducts } from '@/composables/useProducts'
import { useSuppliers } from '@/composables/useSuppliers'

const LOW_STOCK_THRESHOLD = 20

const products = useProducts()
const suppliers = useSuppliers()
const deliveries = useDeliveries()

const from = ref('')
const to = ref('')
const status = ref<'' | DeliveryStatus>('')

const lowStock = computed(() => products.items.value.filter((p) => p.stock <= LOW_STOCK_THRESHOLD))

const filteredDeliveries = computed(() => {
  return deliveries.items.value.filter((d) => {
    if (status.value && d.status !== status.value) return false
    if (from.value && d.date < from.value) return false
    if (to.value && d.date > to.value) return false
    return true
  })
})

const totalQty = computed(() =>
  filteredDeliveries.value.reduce((acc, d) => acc + d.items.reduce((a, it) => a + it.qty, 0), 0),
)

const totalCost = computed(() =>
  filteredDeliveries.value.reduce(
    (acc, d) => acc + d.items.reduce((a, it) => a + it.qty * it.purchasePrice, 0),
    0,
  ),
)

const uniqueSuppliers = computed(() => new Set(filteredDeliveries.value.map((d) => d.supplierId)).size)

const topSuppliers = computed(() => {
  const map = new Map<number, { supplierId: number; total: number; count: number }>()

  for (const d of filteredDeliveries.value) {
    const cur = map.get(d.supplierId) ?? { supplierId: d.supplierId, total: 0, count: 0 }
    cur.count += 1
    cur.total += d.items.reduce((a, it) => a + it.qty * it.purchasePrice, 0)
    map.set(d.supplierId, cur)
  }

  return [...map.values()]
    .map((row) => {
      const s = suppliers.items.value.find((x) => x.id === row.supplierId)
      return {
        supplierId: row.supplierId,
        name: s?.name ?? `#${row.supplierId}`,
        country: s?.country ?? '-',
        total: Math.round(row.total),
        count: row.count,
      }
    })
    .sort((a, b) => b.total - a.total)
    .slice(0, 10)
})

onMounted(() => {
  void products.refresh()
  void suppliers.refresh()
  void deliveries.refresh()
})
</script>
