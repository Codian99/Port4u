import { skillCategories } from './app/data/skills'
import { projects } from './app/data/projects'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  ssr: true,
  nitro: { compressPublicAssets: true },

  devtools: { enabled: process.env.NODE_ENV !== 'production' },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@nuxt/eslint',
  ],

  css: ['~/assets/css/main.css'],

  components: [{ path: '~/components', pathPrefix: false }],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },

  runtimeConfig: {
    backendUrl: process.env.NUXT_BACKEND_URL || 'http://localhost:8000',
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '/api/v1',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
      siteName: 'Port4U',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'dark',
    fallback: 'dark',
    storageKey: 'portfolio-color-mode',
  },

  icon: {
    clientBundle: {
      scan: true,
      icons: skillCategories.flatMap((group) =>
        group.skills.map((s) => s.icon).filter((name): name is string => !!name)
      ),
      sizeLimitKb: 100,
    },
    fallbackToApi: false,
    serverBundle: {
      collections: ['lucide', 'devicon', 'simple-icons'],
    },
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      titleTemplate: '%s | Port4U',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#080808' },
        { name: 'format-detection', content: 'telephone=no' },
        {
          name: 'description',
          content:
            'Portfolio of Port4u, a WordPress developer specialising in custom themes, plugins, WooCommerce stores, migrations and performance optimization.',
        },

        { name: 'og:site_name', content: 'Port4U' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
  },

  typescript: {
    strict: true,
    typeCheck: true,
  },

  sitemap: {
    enabled: true,
    autoLastmod: true,
    urls: projects.map((project) => '/projects/' + project.slug),
  },

  robots: {
    enabled: true,
    disallow: ['/admin'],
  },

  routeRules: {
    '/images/**': { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } },
  },
})