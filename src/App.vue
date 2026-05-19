<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
    <header class="border-b bg-white/80 backdrop-blur">
      <div class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2 font-bold">
          <img
            class="h-9 w-9 rounded-full object-cover ring-1 ring-black/10"
            src="/images/22ff7ff79e6210565774dc9ac27c8036.jpg"
            alt="Цветочек"
          />
          <span class="text-lg">Cosmetic Company DB</span>
        </div>
        <nav class="flex gap-3 text-sm">
          <RouterLink class="hover:underline" to="/">Главная</RouterLink>
          <RouterLink class="hover:underline" to="/products">Продукция</RouterLink>
          <RouterLink class="hover:underline" to="/suppliers">Поставщики</RouterLink>
          <RouterLink class="hover:underline" to="/deliveries">Поставки</RouterLink>
          <RouterLink class="hover:underline" to="/reports">Отчёты</RouterLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-6 w-full flex-1">
      <RouterView />
    </main>

    <footer class="border-t bg-white/80 backdrop-blur">
      <div class="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-2">
        <div class="space-y-3">
          <div class="text-sm font-semibold text-gray-900">Контакты</div>

          <div class="text-sm text-gray-700">
            <div class="font-medium text-gray-900">Адрес</div>
            <div>{{ addressText }}</div>
          </div>

          <div class="text-sm text-gray-700">
            <div class="font-medium text-gray-900">Соцсети</div>
            <div class="mt-1 flex flex-wrap gap-3">
              <a class="underline underline-offset-4 hover:text-gray-900" :href="instagramUrl" target="_blank" rel="noreferrer">Instagram</a>
              <a class="underline underline-offset-4 hover:text-gray-900" :href="telegramUrl" target="_blank" rel="noreferrer">Telegram</a>
            </div>
          </div>

          <div class="pt-2 text-xs text-gray-500">© {{ new Date().getFullYear() }} Cosmetic Company DB</div>
        </div>

        <div class="space-y-3">
          <div class="text-sm font-semibold text-gray-900">Карта</div>
          <div class="overflow-hidden rounded-xl ring-1 ring-gray-200 bg-white">
            <iframe
              class="h-56 w-full"
              :src="mapEmbedUrl"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const instagramUrl = 'https://instagram.com/gerakxx'
const telegramUrl = 'https://t.me/gerakxx'
const addressText = 'Республика Беларусь, Минск'
const mapEmbedUrl =
'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2352.982533227981!2d27.518144776280675!3d53.860958536095076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46dbd043e935eb99%3A0xa01aeb09efefca4d!2z0JzQtdC20LTRg9C90LDRgNC-0LTQvdGL0Lkg0YPQvdC40LLQtdGA0YHQuNGC0LXRgiAi0JzQmNCi0KHQniI!5e0!3m2!1sru!2sfi!4v1777157272093!5m2!1sru!2sfi'
 </script>