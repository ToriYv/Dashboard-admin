import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

// Типы для API ответов
interface RegisterResponse {
  message: string;
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

interface LoginResponse {
  message: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
  token?: string;
}

interface SessionResponse {
  user: {
    id: string;
    email: string;
    role: string;
  } | null;
}

interface SessionUser {
  id: string;
  email: string;
  role: string;
}

export const useAuth = () => {
  const router = useRouter();
  const authStore = useAuthStore();
  
  // Проверка аутентификации
  const isAuthenticated = computed(() => authStore.isAuthenticated);
  
  // Роль пользователя
  const userRole = computed(() => authStore.user?.role || null);
  
  // Регистрация
  const register = async (email: string, password: string, role: string = 'USER') => {
    const response = await $fetch<RegisterResponse>('/api/auth/register', {
      method: 'POST',
      body: { email, password, role },
      credentials: 'include'
    });
    
    return response;
  };
  
  // Вход в систему
  const login = async (email: string, password: string) => {
    const response = await $fetch<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
      credentials: 'include'
    });
    
    // Сохраняем данные пользователя
    authStore.setUser(response.user, response.token || 'authenticated');
    
    return response;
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
      authStore.logout();
      router.push('/auth/login');
    }
  };
  
  // Проверка аутентификации при загрузке приложения
  const checkAuth = async () => {
    const response = await $fetch<SessionResponse>('/api/auth/session', {
      credentials: 'include'
    });
    
    if (response.user) {
      authStore.setUser(response.user, 'authenticated');
    }
  };
  
  return {
    isAuthenticated,
    userRole,
    register,
    login,
    logout,
    checkAuth
  };
};