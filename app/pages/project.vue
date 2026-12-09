<script setup lang="ts">
const benefits = [
  { title: 'Замер', description: 'Мастер фиксирует размеры, розетки и положение выводов.' },
  { title: 'Проект', description: 'Дизайнер согласует эскиз, материалы и смету.' },
  { title: 'Монтаж', description: 'Бригада собирает кухню и передаёт акт приёмки.' }
]
const planOptions = [
  { label: 'Угловая', value: 'corner' },
  { label: 'Прямая', value: 'straight' }
]
const plan = ref('corner')
const wall = ref(320)
const side = ref(210)
const material = ref('Шпон дуба')
const materials = ['Шпон дуба', 'Крашеный МДФ']
const validSize = (value: number) => Number.isInteger(value) && value >= 100 && value <= 600
const valid = computed(
  () => validSize(wall.value) && (plan.value === 'straight' || validSize(side.value))
)
const dimensions = computed(() =>
  plan.value === 'corner' ? wall.value + ' × ' + side.value + ' см' : wall.value + ' см'
)
const layout = computed(() => (plan.value === 'corner' ? 'Угловая' : 'Прямая'))
const specification = computed(() =>
  [layout.value + ' кухня', dimensions.value, material.value].join(' · ')
)
const copyStatus = ref('')
const receipt = ref('')
watch(specification, () => {
  copyStatus.value = ''
  receipt.value = ''
  sent.value = false
})
async function copySpecification() {
  if (!valid.value) return
  try {
    await navigator.clipboard.writeText(specification.value)
    copyStatus.value = 'Спецификация скопирована.'
  } catch {
    copyStatus.value = specification.value
  }
}
const title = 'Кухни на заказ в Минске · Форма дерева'
const description =
  'Замер, проект и монтаж кухни в Минске. Посмотрите угловую кухню «Линия» и выберите работы для своего помещения.'
useSeoMeta({
  title,
  description,
  ogSiteName: 'Форма дерева',
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://landing.templates.bx-shef.by/og-project.png',
  ogImageAlt: 'Форма дерева — проект кухни «Линия» в дубовом шпоне',
  twitterImage: 'https://landing.templates.bx-shef.by/og-project.png'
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
        url: 'https://landing.templates.bx-shef.by/project',
        about: { '@type': 'Service', name: 'Демонстрационный проект кухни', areaServed: 'Минск' }
      })
    }
  ]
})
const email = ref('')
const sent = ref(false)
watch(email, () => { sent.value = false })
function submitRequest() {
  if (sent.value || !valid.value) return
  receipt.value = specification.value
  sent.value = true
  trackAction('demo_measure_request')
}
</script>

<template>
  <div>
    <B24PageHero
      class="studio-hero"
      orientation="vertical"
      headline="Столярная студия · Минск"
      title="Кухня по вашим размерам"
      :b24ui="{
        container: 'py-10 sm:py-16 lg:py-20 gap-8 lg:gap-12',
        title: 'text-5xl sm:text-7xl tracking-tight',
        description: 'mx-auto max-w-xl'
      }"
      description="Сначала мастер снимет размеры и отметит выводы воды. По ним дизайнер подготовит план мебели и смету, которые вы согласуете до сборки."
      :links="[
        { to: '#request', label: 'Запросить замер', color: 'air-primary' },
        { to: '#benefits', label: 'Этапы заказа', color: 'air-secondary' }
      ]"
    >
      <B24Card id="preview" class="design-preview scroll-mt-20">
        <div class="preview-grid">
          <figure class="project-figure">
            <img
              class="w-full"
              src="/kitchen.webp"
              width="1440"
              height="810"
              fetchpriority="high"
              alt="Базовый проект «Линия»: угловая кухня в шпоне дуба"
            >
            <figcaption>Базовый проект «Линия» · Минск</figcaption>
          </figure>
          <div class="project-controls">
            <h2 class="text-2xl font-bold">Паспорт вашей кухни</h2>
            <B24Tabs
              v-model="plan"
              :items="planOptions"
              :content="false"
              aria-label="Планировка кухни"
            />
            <div class="grid gap-3 sm:grid-cols-2">
              <B24FormField label="Основная стена, см"
                ><B24Input v-model.number="wall" type="number" min="100" max="600" step="1"
              /></B24FormField>
              <B24FormField v-if="plan === 'corner'" label="Боковая стена, см"
                ><B24Input v-model.number="side" type="number" min="100" max="600" step="1"
              /></B24FormField>
            </div>
            <B24FormField label="Фасады"
              ><B24Select v-model="material" :items="materials" class="w-full"
            /></B24FormField>
            <p v-if="valid" class="font-semibold" aria-live="polite">{{ specification }}</p>
            <p v-else role="alert">Введите длину каждой стены целым числом от 100 до 600 см.</p>
            <B24Button to="#request" label="Передать на замер" color="air-primary" :disabled="!valid" />
          </div>
        </div>
      </B24Card>
      <nav aria-label="Инструменты студии в Битрикс24" class="studio-resources">
        <span>Работа студии в Битрикс24</span>
        <B24Link to="https://www.bitrix24.ru/features/crm/sites/">Сайт и заявка</B24Link>
        <B24Link to="https://www.bitrix24.ru/features/company/calendar/">Календарь замеров</B24Link>
        <B24Link to="https://www.bitrix24.ru/features/tasks/flow/">Задачи производства</B24Link>
      </nav>
    </B24PageHero>
    <B24PageSection
      id="project"
      tabindex="-1"
      title="Проект кухни · Линия"
      description="В паспорте собраны параметры для первого разговора с мастером. На замере команда уточнит детали проекта."
    >
      <B24PageGrid>
        <B24PageCard
          :title="layout + ' планировка'"
          description="Сверим свободный проход и открывание дверец, затем расставим мойку, варочную панель и холодильник."
        />
        <B24PageCard
          :title="material"
          description="Привезём образцы покрытия. Проверьте их рядом с полом и столешницей при дневном и вечернем свете."
        />
        <B24PageCard
          :title="valid ? dimensions : 'Размеры стен'"
          description="После чистовой отделки мастер сверяет длину стен, положение розеток и выводов воды."
        />
        <B24PageCard
          title="Хранение"
          description="Выберите удобное место для посуды, запасов и бытовой химии. Уточним высоту полок под вашу технику."
        />
        <B24PageCard
          title="Встроенная техника"
          description="Сверим размеры ниш с паспортами приборов и покажем точки подключения на плане."
        />
        <B24PageCard
          title="Монтаж"
          description="Состав работ и пример цен в BYN доступны в отдельном предложении студии."
          to="/offers"
        />
      </B24PageGrid>
    </B24PageSection>
    <B24PageSection
      id="benefits"
      class="studio-band"
      headline="От замера до приёмки"
      title="Этапы заказа"
      :b24ui="{ container: 'lg:items-start' }"
      orientation="horizontal"
    >
      <ol class="process-list">
        <li v-for="(benefit, index) in benefits" :key="benefit.title">
          <span aria-hidden="true">{{ index + 1 }}</span>
          <div>
            <h3>{{ benefit.title }}</h3>
            <p>{{ benefit.description }}</p>
          </div>
        </li>
      </ol>
    </B24PageSection>
    <B24PageSection
      id="dimensions"
      class="scroll-mt-20"
      title="Проект в цифрах"
      description="Размеры меняются вместе с паспортом кухни. Мастер перепроверит их на замере."
    >
      <B24PageGrid class="sm:grid-cols-3">
        <B24PageCard :title="valid ? wall + ' см' : '—'" description="Длина основной стены" />
        <B24PageCard
          :title="valid ? (plan === 'corner' ? side + ' см' : '0 см') : '—'"
          description="Длина боковой стены"
        />
        <B24PageCard
          :title="valid ? Number(wall) + (plan === 'corner' ? Number(side) : 0) + ' см' : '—'"
          description="Суммарная длина стен вдоль кухни"
        />
      </B24PageGrid>
    </B24PageSection>
    <B24PageCTA
      id="request"
      tabindex="-1"
      title="Заявка на замер"
      description="Оставьте тестовый адрес, чтобы проверить оформление заявки."
      ><template #body>
        <form class="mx-auto grid w-full max-w-md gap-4 text-start" @submit.prevent="submitRequest">
          <p v-if="valid" class="font-semibold">{{ specification }}</p>
          <p v-else>Укажите корректные размеры в паспорте кухни.</p>
          <DemoRequestEmail v-model="email" />
          <B24Button type="submit" color="air-primary" label="Отправить заявку" block size="lg" :disabled="!valid || sent" />
          <div class="flex flex-wrap items-center justify-between gap-3">
            <B24Link to="#preview">Изменить параметры</B24Link>
          <B24Button
            label="Скопировать спецификацию"
            type="button"
            color="air-tertiary-no-accent"
            :disabled="!valid"
            @click="copySpecification"
          />
          </div>
          <p v-if="copyStatus" role="status">{{ copyStatus }}</p>
          <p v-if="sent" role="status">
            Демо-заявка на замер принята. {{ receipt }}. Данные остались в браузере.
          </p>
        </form>
      </template></B24PageCTA
    >
  </div>
</template>
