<script setup lang="ts">
// Простая страница приветствия
</script>

<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold text-gray-900">Админ-панель</h1>
      </div>
    </header>
    
    <!-- Main content -->
    <main class="flex-grow flex items-center justify-center p-4">
      <div class="text-center">
        <h2 class="text-3xl font-extrabold text-gray-900 mb-4">
          Добро пожаловать в админ-панель
        </h2>
        <p class="text-lg text-gray-600 mb-8">
          Управление контентом и пользователями вашего приложения
        </p>
        
        <div class="space-y-4">
          <NuxtLink
            to="/login"
            class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Войти в систему
          </NuxtLink>
          
          <div class="mt-6">
            <p class="text-sm text-gray-500">
              Нет аккаунта? 
              <a href="#" class="font-medium text-indigo-600 hover:text-indigo-500">
                Свяжитесь с администратором
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
    
    <!-- Footer -->
    <footer class="bg-white border-t border-gray-200 py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-center text-sm text-gray-500">
          © 2026 Админ-панель. Все права защищены.
        </p>
      </div>
    </footer>
  </div>
</template>