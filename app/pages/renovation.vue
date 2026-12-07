<script setup lang="ts">
const route = useRoute()
const section = (hash: string) => ({ path: route.path, query: route.query, hash })
const title = 'Ремонт комнаты с понятной сметой · Светлый метр'
const description =
  'Сравните два пакета ремонта комнаты в Минске, рассчитайте ориентировочную стоимость работ по площади и посмотрите комнату до и после ремонта.'
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://landing.templates.bx-shef.by/og-offers.png',
  ogImageAlt: 'Демонстрационная посадочная ремонта комнаты'
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: 'https://landing.templates.bx-shef.by/renovation',
        about: { '@type': 'Service', name: 'Демонстрационный ремонт комнаты', areaServed: 'Минск' }
      })
    }
  ]
})

// Демо-правило расчёта: площадь × ставка выбранного пакета. Материалы не входят.
const packages = [
  { value: 'refresh', label: 'Освежить', rate: 45, description: 'Подготовка стен и покраска · 45 BYN/м²' },
  { value: 'finish', label: 'Обновить', rate: 85, description: 'Стены, напольное покрытие и плинтусы · 85 BYN/м²' }
]
const areaLimits = { min: 12, max: 80 }
const packageId = ref('refresh')
const area = ref(32)
const selected = computed(() => packages.find(item => item.value === packageId.value) ?? packages[0]!)
const validArea = computed(
  () => Number.isInteger(area.value) && area.value >= areaLimits.min && area.value <= areaLimits.max
)
const money = new Intl.NumberFormat('ru-BY', { style: 'currency', currency: 'BYN', maximumFractionDigits: 0 })
const total = computed(() => money.format(selected.value.rate * area.value))
const summary = computed(() => `«${selected.value.label}», ${area.value} м², ориентир ${total.value}`)

const split = ref(50)
const splitText = computed(() => `До ремонта: ${split.value}%. После ремонта: ${100 - split.value}%.`)

const email = ref('')
const receipt = ref('')
watch([packageId, area], () => {
  receipt.value = ''
})
function submitRequest() {
  if (!validArea.value) return
  receipt.value = summary.value
  email.value = ''
  trackAction('demo_lead_submit')
}
</script>

<template>
  <div>
    <B24PageHero
      orientation="vertical"
      class="renovation-hero"
      headline="Ремонт комнаты · Минск · Демо"
      title="Ремонт с понятной сметой"
      description="Сравните два пакета для комнаты и узнайте ориентировочную стоимость работ до заявки."
      :b24ui="{
        container: 'py-10 sm:py-16 lg:py-20 gap-6 lg:gap-10',
        title: 'text-5xl sm:text-7xl tracking-tight',
        description: 'max-w-xl mx-auto'
      }"
      :links="[
        { to: section('#calculator'), label: 'Рассчитать стоимость', color: 'air-primary' },
        { to: section('#comparison'), label: 'До и после', color: 'air-secondary' }
      ]"
    />

    <B24PageSection
      id="calculator"
      class="studio-band scroll-mt-16"
      title="Сколько стоит ремонт комнаты?"
      description="Выберите пакет работ и площадь комнаты. Сумма меняется сразу, все цены в белорусских рублях."
    >
      <div class="renovation-calculator">
        <div class="grid gap-6">
          <B24RadioGroup
            v-model="packageId"
            :items="packages"
            legend="Пакет работ"
            variant="card"
          />
          <B24FormField
            label="Площадь комнаты, м²"
            :description="`От ${areaLimits.min} до ${areaLimits.max} м²`"
            :error="validArea ? undefined : `Введите целое число от ${areaLimits.min} до ${areaLimits.max}.`"
          >
            <div class="grid gap-3">
              <B24InputNumber v-model="area" :min="areaLimits.min" :max="areaLimits.max" :step="1" />
              <input
                v-model.number="area"
                class="renovation-range"
                type="range"
                :min="areaLimits.min"
                :max="areaLimits.max"
                step="1"
                aria-label="Площадь комнаты, ползунок"
                :aria-valuetext="`${area} м²`"
              >
            </div>
          </B24FormField>
        </div>
        <B24Card>
          <p class="text-description">Ориентир за работы</p>
          <output class="renovation-total" aria-live="polite">{{ validArea ? total : '—' }}</output>
          <p class="text-description">
            {{ area }} м² × {{ selected.rate }} BYN/м². Материалы не включены.
          </p>
          <B24Button
            :to="section('#request')"
            label="Оставить заявку"
            color="air-primary"
            class="mt-4"
            :disabled="!validArea"
          />
        </B24Card>
      </div>
    </B24PageSection>

    <B24PageSection
      id="comparison"
      class="scroll-mt-16"
      title="Комната до и после ремонта"
      description="Передвиньте ползунок, чтобы сравнить черновую комнату и готовый интерьер. Иллюстрации сгенерированы для этого примера."
    >
      <figure class="renovation-compare">
        <div class="renovation-compare__frame">
          <img
            src="/room-before.webp"
            width="760"
            height="1013"
            alt="До ремонта: пустая комната с черновой отделкой"
            loading="lazy"
          >
          <img
            src="/room-after.webp"
            width="760"
            height="1013"
            alt="После ремонта: готовая гостиная с диваном и деревянным полом"
            loading="lazy"
            :style="{ clipPath: `inset(0 0 0 ${split}%)` }"
          >
          <div aria-hidden="true" class="renovation-compare__line" :style="{ left: `${split}%` }" />
        </div>
        <figcaption>
          <span>До ремонта</span>
          <span>После ремонта</span>
        </figcaption>
        <input
          v-model.number="split"
          class="renovation-range"
          type="range"
          min="0"
          max="100"
          step="1"
          aria-label="Граница сравнения"
          :aria-valuetext="splitText"
        >
        <div class="flex flex-wrap gap-2">
          <B24Button label="Показать до" color="air-secondary" @click="split = 100" />
          <B24Button label="Показать после" color="air-secondary" @click="split = 0" />
          <B24Button :to="section('#calculator')" label="Рассчитать стоимость" color="air-tertiary" />
        </div>
      </figure>
    </B24PageSection>

    <B24PageCTA
      id="request"
      tabindex="-1"
      class="scroll-mt-16"
      title="Заявка на ремонт"
      description="Форма работает в деморежиме. Введите тестовый адрес."
    >
      <template #body>
        <form class="grid justify-items-start gap-4" @submit.prevent="submitRequest">
          <p v-if="validArea" class="font-semibold">{{ summary }}</p>
          <p v-else>Укажите площадь комнаты в расчёте.</p>
          <label class="grid gap-1">
            Email для подтверждения (демо)
            <B24Input
              v-model="email"
              type="email"
              autocomplete="off"
              required
              @focus.once="trackAction('form_start')"
            />
          </label>
          <B24Button type="submit" color="air-primary" label="Отправить тестовую заявку" :disabled="!validArea" />
          <p role="status">
            <template v-if="receipt">Тестовая заявка принята. {{ receipt }}. Данные остались в браузере.</template>
          </p>
        </form>
      </template>
    </B24PageCTA>
  </div>
</template>
