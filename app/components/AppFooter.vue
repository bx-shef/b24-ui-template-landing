<script setup lang="ts">
const links = [
  { label: 'Пример проекта', to: '/project' },
  { label: 'Пример акции', to: '/offers' },
  { label: 'Пример ремонта', to: '/renovation' },
  { label: 'Библиотека UI', to: 'https://b24-ui.bx-shef.by/' },
  { label: 'GitHub', to: 'https://github.com/bx-shef/b24-ui-template-landing' }
]
</script>

<template>
  <B24Footer
    :b24ui="{
      container: 'border-t border-(--ui-color-divider-default) lg:py-8',
      right: 'gap-x-0 flex-wrap'
    }"
  >
    <template #left>
      <p class="text-sm text-description">
        Landing · Битрикс24 UI · © {{ new Date().getFullYear() }}
      </p>
    </template>

    <template #right>
      <B24Button
        v-for="link in links"
        :key="link.label"
        :label="link.label"
        :to="link.to"
        color="air-tertiary"
        class="font-light"
        size="sm"
      />
      <TemplateTools />
    </template>
  </B24Footer>
</template>
