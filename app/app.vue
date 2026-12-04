<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
const route = useRoute()
const pagePath = computed(() =>
  route.name === 'offers' ? '/offers' : route.path.replace(/\/$/, '') || '/'
)
const canonical = computed(() => new URL(pagePath.value, 'https://landing.templates.bx-shef.by').href)
useHead(() => ({ link: [{ rel: 'canonical', href: canonical.value }] }))
useSeoMeta({ ogUrl: () => canonical.value })
</script>
<template>
  <B24App :locale="ru">
    <AppHeader />
    <B24Main><NuxtPage /></B24Main>
    <AppFooter />
  </B24App>
</template>
