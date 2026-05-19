<script setup>
import WelcomeItem from './WelcomeItem.vue'

const openReadmeInEditor = () => fetch('/__open-in-editor?file=README.md')
</script>

<template>
  <WelcomeItem>
    <template #icon>
      2013-2024
    </template>
    <template #heading>School</template>
    Школу закончила со средним балом 8.5, можно было и получше
  </WelcomeItem>

  <WelcomeItem><s></s>
    <template #icon>
      2024-2028
    </template>  
    По планам получу диплом об окончании высшго образования в 2028 году и начну свободный путь

  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      2028-2030
    </template>
    <template #heading>Junior</template>
    Junior (Младший специалист): Начальный уровень. Знает основы, пишет простой код, часто ошибается, нуждается в проверке кода (code review) более опытными коллегами.
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      2030-2034
    </template>
    <template #heading>Middle</template>
Middle (Средний специалист): Опытный разработчик. Работает автономно, знает технологии, решает типичные задачи без контроля, может наставлять джунов.
  </WelcomeItem>

  <WelcomeItem>
    <template #icon>
      2034-2040
    </template>
    <template #heading>Senior</template>
    Senior (Старший специалист): Эксперт. Отвечает за архитектуру, принимает ключевые технические решения, оптимизирует процессы, обладает высокими софт-скиллами.
    </WelcomeItem>
</template>
