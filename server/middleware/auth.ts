import jwt from 'jsonwebtoken';
import { H3Event, sendError } from 'h3';

const JWT_SECRET = process.env.JWT_SECRET as string;

// Список публичных путей (не требуют авторизации)
const publicPaths = ['/api/auth/login', '/api/auth/register'];

export default defineEventHandler(async (event: H3Event) => {
  const url = event.path || event.node.req.url || '';

  // ⭐ КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: проверяем только API запросы
  if (!url.startsWith('/api')) {
    return; // Пропускаем все не-API запросы (страницы, статику)
  }

  // Проверяем публичные API пути
  if (publicPaths.some(path => url.startsWith(path))) {
    return; // Пропускаем логин и регистрацию
  }
  
  // Получение токена из httpOnly куки
  const token = getCookie(event, 'auth_token');
  
  if (!token) {
    return sendError(event, createError({
      statusCode: 401,
      statusMessage: 'Authorization cookie missing'
    }));
  }
  
  try {
    // Верификация токена
    const decoded = jwt.verify(token, JWT_SECRET) as { 
      userId: string, 
      email: string, 
      role: string 
    };
    
    // Добавление данных пользователя в event
    event.context.auth = decoded;
  } catch (error) {
    return sendError(event, createError({
      statusCode: 401,
      statusMessage: 'Invalid or expired token'
    }));
  }
});