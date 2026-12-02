<script setup lang="ts">
const names = [
  ['Старт', 'starter'], ['Старт Vue', 'starter-vue'], ['Посадочная', 'landing'],
  ['Документация', 'docs'], ['Сервис', 'saas'], ['Панель', 'dashboard'], ['Панель Vue', 'dashboard-vue'],
  ['Чат', 'chat'], ['Чат Vue', 'chat-vue'], ['Редактор', 'editor'], ['Календарь', 'calendar']
] as const
const items = names.map(([label, slug]) => ({
  label, to: slug === 'landing' ? '/' : `https://${slug}.templates.bx-shef.by/`
}))
</script>
<template>
  <B24DropdownMenu :modal="false" :items="items" :content="{ align: 'start' }">
    <B24Button label="Шаблоны" size="xs" color="air-secondary" use-dropdown class="rounded-full" />
  </B24DropdownMenu>
</template>
