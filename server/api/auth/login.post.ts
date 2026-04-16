import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { H3Event } from 'h3';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

// Получение секрета из переменных окружения
const JWT_SECRET = process.env.JWT_SECRET as string;

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event);
  
  // Валидация входных данных
  if (!body.email || !body.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required'
    });
  }
  
  // Поиск пользователя
  const user = await prisma.user.findUnique({
    where: { email: body.email }
  });
  
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials'
    });
  }
  
  // Проверка пароля
  const isValidPassword = await bcrypt.compare(body.password, user.password_hash);
  
  if (!isValidPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid credentials'
    });
  }
  
  // Генерация JWT токена
  const token = jwt.sign(
    { 
      userId: user.id, 
      email: user.email, 
      role: user.role 
    }, 
    JWT_SECRET, 
    { expiresIn: '24h' }
  );
  
  // Установка httpOnly куки
  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24, // 24 часа
    path: '/'
  });
  
  // Удаление хеша пароля из ответа
  const { password_hash, ...userWithoutPassword } = user;
  
  // Возвращаем только пользователя без токена
  return {
    user: userWithoutPassword
  };
});