<template>
  <div class="rounded-lg border bg-white p-4">
    <div class="font-semibold">Быстрые действия</div>
    <div class="mt-3 flex flex-wrap gap-2">
      <RouterLink class="rounded-md bg-[#F19CBB] px-3 py-2 text-sm text-white hover:bg-[#E88FB1]" to="/products">
        Перейти к товарам
      </RouterLink>
      <RouterLink class="rounded-md bg-[#F19CBB] px-3 py-2 text-sm text-white hover:bg-[#E88FB1]" to="/suppliers">
        Перейти к поставщикам
      </RouterLink>
      <RouterLink class="rounded-md bg-[#F19CBB] px-3 py-2 text-sm text-white hover:bg-[#E88FB1]" to="/deliveries">
        Перейти к поставкам
      </RouterLink>
      <RouterLink class="rounded-md bg-white px-3 py-2 text-sm text-gray-900 border border-gray-300 hover:bg-gray-50" to="/reports">
        Отчёты
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
