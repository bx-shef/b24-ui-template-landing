<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'
import { Motion } from 'motion-v'
import type { VariantType } from 'motion-v'

const route = useRoute()
const pagePath = computed(() => route.path.replace(/\/$/, '') || '/')
const open = ref(false)
// B24Header switches to desktop navigation at lg (bx-shef/b24-ui#368).
const desktopNavigation = useMediaQuery('(min-width: 64rem)')
watch(desktopNavigation, (desktop) => {
  if (desktop) open.value = false
})
watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
const currentHash = ref('')
let frame = 0
const sectionIds = computed(() =>
  pagePath.value === '/offers'
    ? ['prices', 'selection', 'conditions', 'request']
    : pagePath.value === '/project'
      ? ['preview', 'benefits', 'dimensions', 'request']
      : pagePath.value === '/renovation' ? ['calculator', 'comparison', 'request'] : ['features', 'metrics']
)
function syncSection() {
  frame = 0
  const marker = Math.min(200, window.innerHeight / 3)
  const active = sectionIds.value.findLast((id) => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= marker
  })
  currentHash.value = active ? '#' + active : ''
}
function onScroll() {
  if (!frame) frame = window.requestAnimationFrame(syncSection)
}
onMounted(() => {
  currentHash.value = window.location.hash
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.cancelAnimationFrame(frame)
})
watch(
  () => route.fullPath,
  () => {
    currentHash.value = route.hash
  }
)
function sectionLink(label: string, hash: string) {
  return {
    label,
    to: { path: route.path, query: route.query, hash },
    exactHash: true,
    active: currentHash.value === hash
  }
}
const links = computed(() =>
  pagePath.value === '/offers'
    ? [
        { label: 'Проекты кухонь', to: '/project' },
        sectionLink('Цены', '#prices'),
        sectionLink('Подбор', '#selection'),
        sectionLink('Условия акции', '#conditions')
      ]
    : pagePath.value === '/project' ? [
        { label: 'Акция на монтаж', to: '/offers' },
        sectionLink('Проект', '#preview'),
        sectionLink('Этапы', '#benefits'),
        sectionLink('Размеры', '#dimensions'),
        sectionLink('Запросить замер', '#request')
      ] : pagePath.value === '/renovation' ? [
        sectionLink('Расчёт', '#calculator'),
        sectionLink('До и после', '#comparison'),
        sectionLink('Заявка', '#request')
      ] : [sectionLink('Возможности', '#features'), sectionLink('Показатели', '#metrics')]
)
const brand = computed(() =>
  pagePath.value === '/' ? 'Пульс' : pagePath.value === '/renovation' ? 'Светлый метр' : 'Форма дерева'
)
const actions = computed(() =>
  pagePath.value === '/'
    ? { secondary: { label: 'Пример акции', to: '/offers' }, primary: { label: 'Взять шаблон', to: 'https://github.com/bx-shef/b24-ui-template-landing' } }
    : pagePath.value === '/renovation'
      ? { secondary: { label: 'Пример акции', to: '/offers' }, primary: { label: 'Рассчитать', to: '/renovation#calculator' } }
      : { secondary: { label: 'Акция', to: '/offers#prices' }, primary: { label: 'Собрать проект', to: '/project#preview' } }
)

const variants: Record<string, VariantType | ((custom: unknown) => VariantType)> = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1
  },
  close: (custom: unknown) => {
    const c = custom as number
    return {
      rotate: c === 1 ? 45 : c === 3 ? -45 : 0,
      y: c === 1 ? 6 : c === 3 ? -6 : 0,
      opacity: c === 2 ? 0 : 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20
      }
    }
  }
}
</script>

<template>
  <B24Header v-model:open="open" toggle-side="right" :b24ui="{ left: 'min-w-0', right: 'shrink-0' }">
    <template #left>
      <NuxtLink
        to="/"
        class="min-w-0 focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1"
      >
        <span class="block font-bold text-lg leading-tight sm:whitespace-nowrap">{{ brand }}</span>
      </NuxtLink>

      <TemplateMenu />
    </template>

    <B24NavigationMenu
      :items="links"
      aria-label="Разделы"
    />

    <template #right>
      <B24ColorModeButton class="max-lg:min-h-11 max-lg:min-w-11" />
      <B24Button
        :to="actions.secondary.to"
        :label="actions.secondary.label"
        color="air-tertiary"
        class="hidden"
        :class="pagePath === '/project' ? 'xl:flex' : 'lg:flex'"
      />
      <B24Button
        :label="actions.primary.label"
        color="air-primary"
        class="hidden lg:flex"
        :to="actions.primary.to"
      />
    </template>

    <template #toggle="{ open: isOpen, toggle, b24ui }">
      <B24Button
        size="sm"
        color="air-tertiary"
        square
        :aria-label="isOpen ? 'Закрыть навигацию' : 'Открыть навигацию'"
        :aria-expanded="isOpen"
        class="min-h-11 min-w-11"
        :class="b24ui.toggle({ toggleSide: 'right' })"
        @click="toggle"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <Motion
            as="line"
            x1="4"
            y1="6"
            x2="20"
            y2="6"
            :variants="variants"
            :animate="isOpen ? 'close' : 'normal'"
            :custom="1"
            tabindex="-1"
          />
          <Motion
            as="line"
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            :variants="variants"
            :animate="isOpen ? 'close' : 'normal'"
            :custom="2"
            tabindex="-1"
          />
          <Motion
            as="line"
            x1="4"
            y1="18"
            x2="20"
            y2="18"
            :variants="variants"
            :animate="isOpen ? 'close' : 'normal'"
            :custom="3"
            tabindex="-1"
          />
        </svg>
      </B24Button>
    </template>

    <template #body>
      <B24NavigationMenu
        :items="links"
        aria-label="Разделы"
        orientation="vertical"
        @click="open = false"
      />

      <div class="mt-4 flex flex-col gap-2">
        <B24Button
          :to="actions.secondary.to"
          :label="actions.secondary.label"
          color="air-tertiary"
          block
        />
        <B24Button
          :label="actions.primary.label"
          color="air-primary"
          block
          :to="actions.primary.to"
        />
      </div>
    </template>
  </B24Header>
</template>
