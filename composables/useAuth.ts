import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

export const useAuth = () => {
  const router = useRouter();
  const token = ref<string | null>(null);
  const user = ref<any>(null);
  
  // Проверка аутентификации
  const isAuthenticated = computed(() => {
    return !!token.value;
  });
  
  // Роль пользователя
  const userRole = computed(() => {
    return user.value?.role || null;
  });
  
  // Регистрация
  const register = async (email: string, password: string, role: string = 'USER') => {
    try {
      const response = await $fetch('/api/auth/register', {
        method: 'POST',
        body: { email, password, role },
        credentials: 'include'
      });
      
      return response;
    } catch (error) {
      throw error;
    }
  };
  
  // Вход в систему
  const login = async (email: string, password: string) => {
    try {
      const response: any = await $fetch('/api/auth/login', {
        method: 'POST',
        body: { email, password },
        credentials: 'include'
      });
      
      // Данные пользователя возвращаются сервером
      user.value = response.user;
      
      // Проверяем сессию для подтверждения аутентификации
      await checkAuth();
      
      return response;
    } catch (error) {
      throw error;
    }
  };
  
  // Выход из системы
  const logout = async () => {
    try {
      await $fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      // Игнорируем ошибки при выходе
      console.warn('Logout error:', error);
    } finally {
      token.value = null;
      user.value = null;
      router.push('/auth/login');
    }
  };
  
  // Проверка аутентификации при загрузке приложения
  const checkAuth = async () => {
    try {
      // Проверка сессии через сервер
      const response: any = await $fetch('/api/auth/session', {
        credentials: 'include'
      });
      
      if (response.user) {
        user.value = response.user;
        // Устанавливаем флаг аутентификации
        token.value = 'authenticated';
      }
    } catch (error) {
      // Если сессия недействительна, очищаем данные
      token.value = null;
      user.value = null;
    }
  };
  
  return {
    token,
    user,
    isAuthenticated,
    userRole,
    register,
    login,
    logout,
    checkAuth
  };
};