// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  devServer: {
    port: 3001
  },

  runtimeConfig: {
    public: {
      // backend (mini-crm API) runs on :3000, frontend dev server on :3001
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3000'
    }
  },

  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  // this app's design is light-only (see fixed palette in app.vue); prevent
  // @nuxt/ui from switching to dark mode based on the visitor's OS setting
  colorMode: {
    preference: 'light',
    fallback: 'light'
  }
})