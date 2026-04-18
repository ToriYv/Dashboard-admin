// https://nuxt.com/docs/api/configuration/nuxt-config
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  pages: true,
  devServer: {
    host: 'localhost',
    port: 3000
  },
  // Настройка маршрутов
  routeRules: {
    '/': { redirect: '/auth/login' },
    '/index': { redirect: '/auth/login' },
    '/login': { redirect: '/auth/login' }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  imports: {
    autoImport: true,
    dirs: [
      'composables',
      'stores'
    ]
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
      ]
    },
    plugins: [
      tsconfigPaths()
    ]
  },
  nitro: {
    rollupConfig: {
      external: ['@prisma/client']
    },
    cors: true,
    devProxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  typescript: {
    shim: false
  },
  alias: {
    '@generated/prisma': './app/generated/prisma/index.ts',
    '@': './app',
    '~': './app'
  }
})
