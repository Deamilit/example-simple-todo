// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true },
  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@nuxt/ui',
  ],
  css: [
    '~/assets/styles/imports.css',
    '~/assets/styles/defaults.scss',
  ],
  app: {
    head: {
      title: 'Simple Todo list',
      link: [{ rel: 'icon', href: '/favicon.ico' }],
      htmlAttrs: {
        lang: 'ru',
      },
    },
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData:
            '@use "@/assets/styles/_globals.scss" as *;',
        },
      },
    },
    build: {
      terserOptions: {
        format: {
          comments: false,
        },
      },
    },
  },
  fonts: {
    defaults: {
      weights: [300, 400, 500, 600],
      subsets: ['english'],
      styles: ['normal', 'italic'],
    },
  },
  colorMode: {
    preference: 'light',
    fallback: 'light',
  },
})
