<script setup lang="ts">
import { Motion } from 'motion-v'
import { useClipboard, usePreferredReducedMotion } from '@vueuse/core'
import page from '../../content/index.json'

const reducedMotion = usePreferredReducedMotion()
const { title, description } = page.seo

useSeoMeta({
  title,
  ogSiteName: 'Пульс',
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: 'https://landing.templates.bx-shef.by/og.png',
  ogImageAlt: 'Пульс — демонстрация мониторинга сервисов',
  twitterImage: 'https://landing.templates.bx-shef.by/og.png'
})
useHead({
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Пульс',
      url: 'https://landing.templates.bx-shef.by/',
      description,
      inLanguage: 'ru'
    })
  }]
})

const heroTitle = computed(() => {
  const [primary = '', ...secondaryParts] = page.title.split('\n')

  return {
    primary,
    secondary: secondaryParts.join(' ').trim()
  }
})

function enterMotion(delay: number = 0) {
  if (reducedMotion.value === 'reduce') return {}
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay }
  }
}

function scrollMotion(delay: number = 0) {
  if (reducedMotion.value === 'reduce') return {}
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: 1 },
    transition: { duration: 0.6, delay }
  }
}

function staggerMotion(index: number = 0) {
  if (reducedMotion.value === 'reduce') return {}
  return {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    inViewOptions: { once: true, amount: 1 },
    transition: { duration: 0.6, delay: index * 0.08 }
  }
}

const { copy, copied } = useClipboard()
</script>

<template>
  <div class="landing-page">
    <!-- Hero -->
    <B24PageHero
      :b24ui="{
        root: 'pb-24 sm:pb-32',
        container: 'relative z-10 lg:py-32',
        wrapper: 'flex flex-col items-center',
        title: 'text-[clamp(2.75rem,6.4vw,5rem)] tracking-tighter leading-[1.05]',
        description: 'mt-5 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-label',
        links: 'gap-3'
      }"
    >
      <template #top>
        <Motion class="landing-motion" v-bind="staggerMotion(0)">
          <HeroShaders v-if="reducedMotion !== 'reduce'" class="pointer-events-none absolute top-0 inset-x-0 opacity-15 h-full" />
        </Motion>

        <GradientGlow class="top-0 w-2/3 h-1/2" />
      </template>

      <template #headline>
        <Motion class="landing-motion" v-bind="enterMotion(0.2)">
          <B24Badge
            color="air-secondary"
            :label="page.hero.headline"
            class="rounded-full px-3 py-1.5 gap-1.5 bg-white/5 backdrop-blur-sm"
          >
            <template #leading>
              <B24Chip
                color="air-primary"
                inset
                standalone
                :b24ui="{ base: 'animate-pulse ring-0' }"
              />
            </template>
          </B24Badge>
        </Motion>
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="enterMotion(0.35)"
          class="landing-motion inline-block"
        >
          {{ heroTitle.primary }}
          <br v-if="heroTitle.secondary">
          <span
            v-if="heroTitle.secondary"
            class="landing-title-accent animate-shimmer bg-size-[200%_auto] bg-clip-text text-transparent"
          >
            {{ heroTitle.secondary }}
          </span>
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="enterMotion(0.5)"
          class="landing-motion inline-block"
        >
          {{ page.description }}
        </Motion>
      </template>

      <template #links>
        <Motion
          class="landing-motion flex flex-wrap justify-center gap-3 sm:gap-6"
          v-bind="enterMotion(0.65)"
        >
          <B24Button
            v-for="(link, index) in page.hero.links"
            :key="link.label"
            v-bind="link"
            :color="index === 0 ? 'air-primary' : 'air-secondary'"
            size="xl"
          />
        </Motion>
      </template>

      <Motion
        v-bind="enterMotion(0.85)"
        class="landing-motion max-w-2xl mx-auto w-full text-left"
      >
        <HeroTerminal :lines="page.terminal.lines" />
      </Motion>

      <Motion
        class="landing-motion max-w-lg mx-auto w-full"
        v-bind="scrollMotion(0.95)"
      >
        <B24PageLogos
          :title="page.logos.title"
          :b24ui="{
            title: 'font-mono uppercase text-xs tracking-[0.12em] text-description',
            logos: 'flex flex-wrap justify-center gap-x-6 gap-y-2'
          }"
        >
          <span v-for="logo in page.logos.items" :key="logo.label" class="flex items-center gap-1.5 text-sm text-description">
            <B24Icon :name="logo.icon" class="size-5" aria-hidden="true" />
            {{ logo.label }}
          </span>
        </B24PageLogos>
      </Motion>
    </B24PageHero>

    <!-- Features -->
    <B24PageSection
      id="features"
      :b24ui="{
        root: 'scroll-mt-(--ui-header-height)',
        container: 'max-w-5xl py-12 sm:py-16 lg:py-20 gap-8 sm:gap-10',
        headline: 'font-mono font-medium text-xs text-(--ui-color-accent-main-primary) uppercase tracking-[0.12em] text-center',
        title: 'max-w-lg mx-auto text-[clamp(2rem,4vw,3rem)] tracking-tight leading-tight',
        description: 'max-w-md mx-auto text-description'
      }"
    >
      <template #headline>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="landing-motion inline-block"
        >
          {{ page.features.headline }}
        </Motion>
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="landing-motion inline-block"
        >
          {{ page.features.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.2)"
          class="landing-motion inline-block"
        >
          {{ page.features.description }}
        </Motion>
      </template>

      <div class="rounded-2xl border border-(--ui-color-divider-default) bg-(--ui-color-bg-content-primary) overflow-hidden">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
          <Motion
v-for="(feature, index) in page.features.items"
            :key="feature.title"
            class="landing-motion"
            v-bind="staggerMotion(index)"
          >
            <B24PageCard
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              class="h-full rounded-none dark:bg-slate-900 duration-300"
              :to="feature.to"
              :b24ui="{
                leading: 'mb-5 flex size-9 justify-center rounded-lg bg-sky-500/10',
                title: 'text-base tracking-tight',
                description: 'text-base leading-relaxed text-description'
              }"
            />
          </Motion>
        </div>
      </div>
    </B24PageSection>

    <!-- Metrics -->
    <B24PageSection
      id="metrics"
      :b24ui="{
        root: 'scroll-mt-(--ui-header-height)',
        container: 'max-w-5xl py-12 sm:py-16 lg:py-20 gap-8 sm:gap-10',
        headline: 'font-mono font-medium text-xs text-(--ui-color-accent-main-primary) uppercase tracking-[0.12em] text-center',
        title: 'max-w-lg mx-auto text-[clamp(2rem,4vw,3rem)] tracking-tight leading-tight',
        description: 'max-w-md mx-auto text-description'
      }"
    >
      <template #headline>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="landing-motion inline-block"
        >
          {{ page.metrics.headline }}
        </Motion>
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="landing-motion inline-block"
        >
          {{ page.metrics.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.2)"
          class="landing-motion inline-block"
        >
          {{ page.metrics.description }}
        </Motion>
      </template>

      <div class="rounded-2xl border border-(--ui-color-divider-default) bg-(--ui-color-bg-content-primary) overflow-hidden">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-px">
          <Motion
v-for="(metric, index) in page.metrics.items"
            :key="metric.label"
            class="landing-motion"
            v-bind="staggerMotion(index)"
          >
            <B24PageCard
              :title="metric.value"
              :description="metric.label"
              class="h-full rounded-none dark:bg-slate-900 duration-300"
              :b24ui="{
                root: 'text-center',
                wrapper: 'items-center',
                title: 'text-[2.25rem] font-bold tracking-tight leading-none ' + metric.class,
                description: 'font-mono text-sm uppercase tracking-[0.06em] text-description mt-3'
              }"
            />
          </Motion>
        </div>
      </div>
    </B24PageSection>

    <!-- CTA -->
    <B24PageCTA
      variant="plain"
      :b24ui="{
        container: 'max-w-3xl py-12 sm:py-16 lg:py-20 text-center',
        title: 'text-[clamp(2rem,4vw,3rem)] tracking-tighter whitespace-pre-line',
        description: 'mx-auto max-w-sm leading-relaxed text-description'
      }"
    >
      <template #top>
        <GradientGlow class="bottom-0 w-2/3 h-1/2" />
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="landing-motion inline-block"
        >
          {{ page.cta.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="landing-motion inline-block"
        >
          {{ page.cta.description }}
        </Motion>
      </template>

      <template #links>
        <Motion
          class="landing-motion flex w-full min-w-0 flex-col items-center justify-center gap-4"
          v-bind="scrollMotion(0.2)"
        >
          <B24Button
            v-for="link in page.cta.links"
            :key="link.label"
            color="air-primary"
            v-bind="link"
            size="xl"
          />

          <div class="grid w-fit max-w-full min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-slate-500 px-3 py-2">
            <code class="min-w-0 text-start font-mono text-sm leading-relaxed [overflow-wrap:anywhere]">{{ page.cta.command }}</code>
            <B24Button
              color="air-secondary"
              square
              :icon="copied ? 'i-bx24-outline-multichoice-on' : 'i-bx24-outline-copy'"
              :aria-label="copied ? 'Скопировано' : 'Скопировать команду'"
              @click="copy(page.cta.command)"
            />
            <span class="sr-only" role="status">{{ copied ? 'Команда скопирована' : '' }}</span>
          </div>
        </Motion>
      </template>
    </B24PageCTA>
  </div>
</template>
