export default defineNuxtConfig({
  modules: ['@bxshefby/b24ui-nuxt'],
  icon: {
    clientBundle: {
      icons: [
        'simple-icons:vercel',
        'bx24:social-github',
        'simple-icons:linear',
        'simple-icons:supabase',
        'simple-icons:stripe',
        'bx24:outline-stress',
        'lucide:radar',
        'bx24:outline-layers',
        'lucide:git-commit-horizontal',
        'bx24:outline-filter-funnel',
        'lucide:notebook-pen'
      ]
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Пульс · Демонстрация мониторинга сервисов',
      meta: [
        {
          name: 'description',
          content:
            'Русская посадочная для сервиса мониторинга на Битрикс24 UI. Журнал запуска, возможности и показатели демонстрационного контура.'
        },
        { property: 'og:title', content: 'Пульс · Демонстрация мониторинга сервисов' },
        {
          property: 'og:description',
          content:
            'Русская посадочная для сервиса мониторинга на Битрикс24 UI. Журнал запуска, возможности и показатели демонстрационного контура.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'Пульс' },
        { property: 'og:image', content: 'https://landing.templates.bx-shef.by/og.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Пульс — демонстрация мониторинга сервисов' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      script: [
        {
          type: 'application/ld+json',
          textContent:
            '{"@context": "https://schema.org", "@type": "WebSite", "name": "Пульс · Демонстрация мониторинга сервисов", "url": "https://landing.templates.bx-shef.by/", "description": "Русская посадочная для сервиса мониторинга на Битрикс24 UI. Журнал запуска, возможности и показатели демонстрационного контура.", "inLanguage": "ru"}'
        }
      ]
    }
  },
  css: ['~/main.css']
})
