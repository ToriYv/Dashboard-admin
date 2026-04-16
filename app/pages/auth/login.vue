<script setup lang="ts">
// Перенаправление на основную страницу логина
const router = useRouter();

// При монтировании компонента перенаправляем на /login
onMounted(() => {
  router.push('/login');
});

// Опционально: можно добавить сообщение о перенаправлении
const redirectMessage = ref('Redirecting to login...');
</script>

<template>
  <div class="flex items-center justify-center min-h-screen">
    <p class="text-gray-500">{{ redirectMessage }}</p>
  </div>
</template>

<style scoped>
/* Стили можно добавить при необходимости */
</style>