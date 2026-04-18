<script setup lang="ts">
// Заглушка дашборда

// Глобальный middleware auth.global.ts уже обеспечивает защиту админ-маршрутов
definePageMeta({
  layout: 'default'
})

const stats = [
  { name: 'Всего постов', value: '24', icon: '📝' },
  { name: 'Пользователи', value: '12', icon: '👥' },
  { name: 'Комментарии', value: '89', icon: '💬' },
  { name: 'Просмотры', value: '3.2k', icon: '👀' }
]
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-gray-900">Админ-панель</h1>
      </div>
    </header>
    
    <!-- Main content -->
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <!-- Stats -->
      <div class="px-4 py-6 sm:px-0">
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div 
            v-for="stat in stats" 
            :key="stat.name"
            class="bg-white overflow-hidden shadow rounded-lg"
          >
            <div class="px-4 py-5 sm:p-6">
              <div class="flex items-center">
                <div class="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                  <span class="text-2xl">{{ stat.icon }}</span>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">
                      {{ stat.name }}
                    </dt>
                    <dd class="flex items-baseline">
                      <div class="text-2xl font-semibold text-gray-900">
                        {{ stat.value }}
                      </div>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Content -->
      <div class="px-4 py-6 sm:px-0">
        <div class="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
          <div class="text-center">
            <h3 class="text-lg font-medium text-gray-900">Дашборд</h3>
            <p class="mt-1 text-sm text-gray-500">
              Здесь будет отображаться статистика и аналитика
            </p>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>