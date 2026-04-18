<script setup lang="ts">
// Глобальный middleware auth.global.ts уже обеспечивает защиту админ-маршрутов
definePageMeta({
  layout: 'default'
})

// Импорт composables
import { ref } from 'vue';
import { navigateTo } from '#app';

// Данные формы
const form = ref({
  title: '',
  content: '',
  status: 'draft' as 'draft' | 'published',
  categoryId: '',
  tagIds: [] as string[]
});

// Ошибки валидации
const errors = ref({
  title: '',
  content: '',
  status: ''
});

// Категории и теги для выбора
const categories = [
  { id: '1', name: 'Технологии' },
  { id: '2', name: 'Разработка' },
  { id: '3', name: 'Дизайн' }
];

const tags = [
  { id: '1', name: 'Nuxt' },
  { id: '2', name: 'Prisma' },
  { id: '3', name: 'Vue' },
  { id: '4', name: 'TypeScript' }
];

// Состояние загрузки
const loading = ref(false);

// Валидация формы
const validateForm = (): boolean => {
  let isValid = true;
  errors.value = { title: '', content: '', status: '' };
  
  if (!form.value.title.trim()) {
    errors.value.title = 'Заголовок обязателен';
    isValid = false;
  } else if (form.value.title.length > 200) {
    errors.value.title = 'Заголовок слишком длинный (максимум 200 символов)';
    isValid = false;
  }
  
  if (!form.value.content.trim()) {
    errors.value.content = 'Содержание обязательно';
    isValid = false;
  }
  
  return isValid;
};

// Обработчик отправки формы
const handleSubmit = async () => {
  if (!validateForm()) return;
  
  loading.value = true;
  
  try {
    // Здесь будет запрос к API
    // await $fetch('/api/posts', {
    //   method: 'POST',
    //   body: form.value
    // });
    
    // Имитация задержки
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Успешное создание
    await navigateTo('/admin/posts');
  } catch (error: any) {
    console.error('Ошибка при создании поста:', error);
    // Обработка ошибок
  } finally {
    loading.value = false;
  }
};

// Переключение тега
const toggleTag = (tagId: string) => {
  const index = form.value.tagIds.indexOf(tagId);
  if (index === -1) {
    form.value.tagIds.push(tagId);
  } else {
    form.value.tagIds.splice(index, 1);
  }
};

// Сброс формы
const resetForm = () => {
  form.value = {
    title: '',
    content: '',
    status: 'draft',
    categoryId: '',
    tagIds: []
  };
  errors.value = { title: '', content: '', status: '' };
};
</script>

<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Создание нового поста</h1>
      <NuxtLink 
        to="/admin/posts" 
        class="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition"
      >
        Назад к списку
      </NuxtLink>
    </div>
    
    <!-- Форма создания поста -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h2 class="text-lg font-medium text-gray-900">Основная информация</h2>
      </div>
      <div class="p-6">
        <form @submit.prevent="handleSubmit">
          <!-- Заголовок -->
          <div class="mb-6">
            <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
              Заголовок *
            </label>
            <input
              id="title"
              v-model="form.title"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Введите заголовок поста"
            >
            <p v-if="errors.title" class="mt-2 text-sm text-red-600">{{ errors.title }}</p>
            <p class="mt-2 text-sm text-gray-500">Максимум 200 символов</p>
          </div>
          
          <!-- Содержание -->
          <div class="mb-6">
            <label for="content" class="block text-sm font-medium text-gray-700 mb-2">
              Содержание *
            </label>
            <textarea
              id="content"
              v-model="form.content"
              rows="8"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Введите содержание поста"
            ></textarea>
            <p v-if="errors.content" class="mt-2 text-sm text-red-600">{{ errors.content }}</p>
          </div>
          
          <!-- Статус -->
          <div class="mb-6">
            <label for="status" class="block text-sm font-medium text-gray-700 mb-2">
              Статус
            </label>
            <select
              id="status"
              v-model="form.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="draft">Черновик</option>
              <option value="published">Опубликовано</option>
            </select>
          </div>
          
          <!-- Категория -->
          <div class="mb-6">
            <label for="category" class="block text-sm font-medium text-gray-700 mb-2">
              Категория
            </label>
            <select
              id="category"
              v-model="form.categoryId"
              class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Без категории</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>
          
          <!-- Теги -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Теги
            </label>
            <div class="flex flex-wrap gap-2 mb-2">
              <button
                v-for="tag in tags"
                :key="tag.id"
                type="button"
                @click="toggleTag(tag.id)"
                :class="[
                  'px-3 py-1 rounded-full text-sm',
                  form.tagIds.includes(tag.id) 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                ]"
              >
                {{ tag.name }}
              </button>
            </div>
            <p class="text-sm text-gray-500">Нажмите на тег, чтобы добавить или удалить его</p>
          </div>
          
          <!-- Кнопки управления -->
          <div class="flex space-x-4">
            <button
              type="submit"
              :disabled="loading"
              class="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <span v-if="!loading">Создать пост</span>
              <span v-else>Создание...</span>
            </button>
            
            <button
              type="button"
              @click="resetForm"
              :disabled="loading"
              class="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50"
            >
              Сбросить
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>