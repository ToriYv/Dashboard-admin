<script setup lang="ts">
// Защита маршрута через middleware
definePageMeta({
  middleware: 'auth'
});

// Использование composable для аутентификации
const { userRole } = useAuth();

// Проверка прав доступа
const hasAccess = computed(() => {
  return userRole.value === 'ADMIN';
});

// Данные для таблицы постов
const posts = [
  { 
    id: 1, 
    title: 'Новый функционал в Nuxt 4', 
    status: 'published', 
    author: 'admin@example.com',
    createdAt: '2024-01-15' 
  },
  { 
    id: 2, 
    title: 'Работа с Prisma в Nuxt', 
    status: 'draft', 
    author: 'user@example.com',
    createdAt: '2024-01-14' 
  },
  { 
    id: 3, 
    title: 'Аутентификация с JWT', 
    status: 'published', 
    author: 'admin@example.com',
    createdAt: '2024-01-13' 
  }
];

// Колонки для таблицы постов
const columns = [
  { key: 'title', label: 'Заголовок' },
  { key: 'author', label: 'Автор' },
  { 
    key: 'status', 
    label: 'Статус',
    formatter: (value: string) => value === 'published' ? 'Опубликовано' : 'Черновик'
  },
  { 
    key: 'createdAt', 
    label: 'Дата',
    formatter: (value: string) => new Date(value).toLocaleDateString('ru-RU')
  },
  { 
    key: 'actions', 
    label: 'Действия',
    formatter: () => ''
  }
];

// Состояние загрузки
const loading = ref(false);

// Функция для загрузки постов
const loadPosts = async () => {
  loading.value = true;
  // Здесь будет запрос к API
  // const response = await $fetch('/api/posts', { params: { page: 1, limit: 10 } });
  // posts.value = response.data;
  
  // Имитация задержки
  await new Promise(resolve => setTimeout(resolve, 1000));
  loading.value = false;
};

// Загрузка данных при создании компонента
onMounted(() => {
  loadPosts();
});

// Функции для управления постами
const editPost = (id: number) => {
  navigateTo(`/admin/posts/${id}/edit`);
};

const deletePost = (id: number) => {
  if (confirm('Вы уверены, что хотите удалить этот пост?')) {
    // Здесь будет запрос к API для удаления
    console.log('Удаление поста', id);
    loadPosts(); // Обновление списка
  }
};
</script>

<template>
  <div v-if="hasAccess" class="p-6">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Управление постами</h1>
      <NuxtLink 
        to="/admin/posts/new" 
        class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Создать пост
      </NuxtLink>
    </div>
    
    <!-- Таблица постов -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h2 class="text-lg font-medium text-gray-900">Список постов</h2>
      </div>
      <div class="p-6">
        <UTable :data="posts" :columns="columns" :loading="loading" />
        
        <!-- Действия для каждой строки -->
        <div 
          v-for="(row, index) in posts" 
          :key="index"
          class="absolute right-4 top-1/2 -translate-y-1/2 flex space-x-2"
        >
          <button 
            @click="editPost(row.id)"
            class="text-indigo-600 hover:text-indigo-900"
          >
            Редактировать
          </button>
          <button 
            @click="deletePost(row.id)"
            class="text-red-600 hover:text-red-900"
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
  
  <div v-else>
    <h1 class="text-2xl font-bold text-gray-900">Доступ запрещен</h1>
    <p>У вас нет прав для доступа к управлению постами.</p>
  </div>
</template>