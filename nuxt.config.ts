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
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [
        { name: 'theme-color', content: '#10151d' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ]
    }
  },
  css: ['~/main.css']
})
