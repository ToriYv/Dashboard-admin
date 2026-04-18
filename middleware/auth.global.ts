import { useAuth } from '../composables/useAuth';
import type { SessionResponse } from '../composables/useAuth';

export default defineNuxtRouteMiddleware(async (to, from) => {
  // Проверяем, требуется ли авторизация для маршрута
  const isProtectedRoute = to.path.startsWith('/admin') || to.path.startsWith('/api/admin');
  const isAdminRoute = to.path.startsWith('/admin');
  
  // Получаем токен из cookie
  const token = useCookie('auth_token');
  
  if (isProtectedRoute && !token.value) {
    // Если маршрут требует авторизации, но токена нет, перенаправляем на страницу входа
    return navigateTo('/auth/login');
  }
  
  // Для админ-маршрутов дополнительно проверяем роль
  if (isAdminRoute && token.value) {
    try {
      const response: SessionResponse = await $fetch('/api/auth/session', {
        credentials: 'include'
      });
      
      // Если пользователь не админ, перенаправляем на главную
      if (!response.user || response.user.role !== 'ADMIN') {
        return navigateTo('/');
      }
    } catch {
      // При ошибке проверки сессии перенаправляем на вход
      return navigateTo('/auth/login');
    }
  }
  
  // Разрешаем переход
  return;
})