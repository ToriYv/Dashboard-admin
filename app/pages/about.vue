<script setup lang="ts">
// Компонент страницы "О нас"
const title = ref('About Us');

// Использование default layout
definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold mb-6">{{ title }}</h1>
    
    <div class="prose max-w-none">
      <p class="text-gray-700 mb-4">
        This is the about page of our Nuxt 3 application. We are committed to providing
        a robust and scalable admin dashboard solution for modern web applications.
      </p>
      
      <p class="text-gray-700 mb-4">
        Our platform leverages the latest technologies including Nuxt 3, Vue 3,
        Prisma ORM, and PostgreSQL to deliver a seamless user experience
        and powerful backend capabilities.
      </p>
      
      <p class="text-gray-700">
        For more information about our project, please contact our development team
        or refer to the documentation in the README file.
      </p>
    </div>
  </div>
</template>