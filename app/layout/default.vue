<script setup lang="ts">
// Базовый layout для приложения
import { useAuth } from '../../composables/useAuth'

const { logout, isAuthenticated, userRole } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center">
            <NuxtLink to="/admin" class="text-xl font-semibold text-gray-900 hover:text-indigo-600">
              Admin Panel
            </NuxtLink>
          </div>
          <!-- Navigation -->
          <nav v-if="isAuthenticated" class="flex items-center space-x-4">
            <NuxtLink 
              to="/admin/posts" 
              class="text-gray-600 hover:text-gray-900"
            >
              Посты
            </NuxtLink>
            <NuxtLink 
              v-if="userRole === 'ADMIN'"
              to="/admin/users" 
              class="text-gray-600 hover:text-gray-900"
            >
              Пользователи
            </NuxtLink>
            <button 
              @click="logout" 
              class="text-gray-600 hover:text-gray-900"
            >
              Выйти
            </button>
          </nav>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <slot />
      </div>
    </main>
  </div>
</template>