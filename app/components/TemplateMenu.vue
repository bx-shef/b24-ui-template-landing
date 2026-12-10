<script setup lang="ts">
const names = [
  ['Старт', 'starter'], ['Старт Vue', 'starter-vue'], ['Посадочная', 'landing'],
  ['Документация', 'docs'], ['Сервис', 'saas'], ['Панель', 'dashboard'], ['Панель Vue', 'dashboard-vue'],
  ['Чат', 'chat'], ['Чат Vue', 'chat-vue'], ['Редактор', 'editor'], ['Календарь', 'calendar']
] as const

const items = [
  names.map(([label, slug]) => slug === 'landing'
    ? { label, checked: true, type: 'checkbox' as const, onSelect: () => navigateTo('/') }
    : { label, to: `https://${slug}.templates.bx-shef.by/` }),
  [
    { label: 'Портфолио · Nuxt UI', to: 'https://portfolio-template.nuxt.dev/' },
    { label: 'Журнал изменений · Nuxt UI', to: 'https://changelog-template.nuxt.dev/' }
  ]
]
</script>

<template>
  <B24DropdownMenu v-slot="{ open }" :modal="false" :items="items" :content="{ align: 'start' }">
    <B24Button
      label="Шаблоны"
      size="xs"
      color="air-secondary"
      trailing-icon="i-bx24-outline-chevron-down-l"
      class="rounded-full max-lg:min-h-11"
      :active="open"
      :b24ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
    />
  </B24DropdownMenu>
</template>
