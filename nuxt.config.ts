// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  pages: true,
  devServer: {
    host: 'localhost',
    port: 3000
  },
  // Настройка маршрутов
  routeRules: {
    '/': { redirect: '/login' },
    '/index': { redirect: '/login' }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nitro: {
    rollupConfig: {
      external: ['@prisma/client']
    },
    cors: true,
    routeRules: {
      '/**': {
        cors: true
      }
    },
    devProxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  },
  typescript: {
    shim: false
  },
  alias: {
    '@generated/prisma': './app/generated/prisma/index.ts',
    '@': './'
  }
})
