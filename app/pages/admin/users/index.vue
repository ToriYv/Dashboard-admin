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

// Данные для таблицы пользователей
const users = [
  { 
    id: 1, 
    email: 'admin@example.com', 
    role: 'ADMIN',
    createdAt: '2024-01-01' 
  },
  { 
    id: 2, 
    email: 'user@example.com', 
    role: 'USER',
    createdAt: '2024-01-02' 
  },
  { 
    id: 3, 
    email: 'editor@example.com', 
    role: 'USER',
    createdAt: '2024-01-03' 
  }
];

// Колонки для таблицы пользователей
const columns = [
  { key: 'email', label: 'Email' },
  { 
    key: 'role', 
    label: 'Роль',
    formatter: (value: string) => value === 'ADMIN' ? 'Администратор' : 'Пользователь'
  },
  { 
    key: 'createdAt', 
    label: 'Дата регистрации',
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

// Функция для загрузки пользователей
const loadUsers = async () => {
  loading.value = true;
  // Здесь будет запрос к API
  // const response = await $fetch('/api/users');
  // users.value = response.data;
  
  // Имитация задержки
  await new Promise(resolve => setTimeout(resolve, 1000));
  loading.value = false;
};

// Загрузка данных при создании компонента
onMounted(() => {
  loadUsers();
});

// Функции для управления пользователями
const editUser = (id: number) => {
  navigateTo(`/admin/users/${id}/edit`);
};

const deleteUser = (id: number) => {
  if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
    // Здесь будет запрос к API для удаления
    console.log('Удаление пользователя', id);
    loadUsers(); // Обновление списка
  }
};
</script>

<template>
  <div v-if="hasAccess" class="p-6">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Управление пользователями</h1>
      <button 
        @click="() => {}" 
        class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Создать пользователя
      </button>
    </div>
    
    <!-- Таблица пользователей -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h2 class="text-lg font-medium text-gray-900">Список пользователей</h2>
      </div>
      <div class="p-6">
        <UTable :data="users" :columns="columns" :loading="loading" />
        
        <!-- Действия для каждой строки -->
        <div 
          v-for="(row, index) in users" 
          :key="index"
          class="absolute right-4 top-1/2 -translate-y-1/2 flex space-x-2"
        >
          <button 
            @click="editUser(row.id)"
            class="text-indigo-600 hover:text-indigo-900"
          >
            Редактировать
          </button>
          <button 
            v-if="row.role !== 'ADMIN'" 
            @click="deleteUser(row.id)"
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
    <p>У вас нет прав для управления пользователями.</p>
  </div>
</template>