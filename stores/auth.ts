import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useCookie } from '#app';

type User = {
  id: string;
  email: string;
  role: string;
}

interface SessionResponse {
  user: User | null;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  // Функция для установки данных пользователя
  const setUser = (userData: User, authToken: string) => {
    user.value = userData
    token.value = authToken
    // Устанавливаем cookie
    // Примечание: secure=true требует HTTPS. В dev режиме может потребоваться удалить
    useCookie('auth_token', { maxAge: 60 * 60 * 24, sameSite: 'strict' }).value = authToken
  }

  // Функция для выхода
  const logout = () => {
    user.value = null
    token.value = null
    // Удаляем cookie
    const cookie = useCookie('auth_token')
    cookie.value = null
  }

  // Функция для проверки, авторизован ли пользователь
  const isAuthenticated = computed(() => {
    return user.value !== null
  })

  // Функция для проверки роли пользователя
  const hasRole = (role: string) => {
    return user.value?.role === role
  }

  return {
    user,
    token,
    setUser,
    logout,
    isAuthenticated,
    hasRole
  }
})

// Pinia плагин для инициализации аутентификации
export const authPlugin = () => {
  const authStore = useAuthStore()
  
  // Инициализация аутентификации при старте приложения
  const initAuth = async () => {
    // secure=true требует HTTPS - используем условную логику для dev режима
    const cookieOptions = import.meta.dev 
      ? { sameSite: 'strict' as const }
      : { secure: true, sameSite: 'strict' as const };
    
    const savedToken = useCookie('auth_token', cookieOptions).value
    if (savedToken) {
      try {
        const response: SessionResponse = await $fetch('/api/auth/session', {
          credentials: 'include'
        })
        if (response.user) {
          authStore.setUser(response.user, savedToken)
        }
      } catch {
        authStore.logout()
      }
    }
  }
  
  // Запускаем инициализацию на клиенте
  if (import.meta.client) {
    initAuth()
  }
}