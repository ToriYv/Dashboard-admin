import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import jwt from 'jsonwebtoken';
import { H3Event } from 'h3';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

const JWT_SECRET = process.env.JWT_SECRET as string;

export default defineEventHandler(async (event: H3Event) => {
  // Получение токена из куки
  const token = getCookie(event, 'auth_token');
  
  if (!token) {
    // Куки отсутствует, возвращаем 401
    throw createError({
      statusCode: 401,
      statusMessage: 'Authorization cookie missing'
    });
  }
  
  try {
    // Верификация JWT токена
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role: string };
    
    // Поиск пользователя в базе данных
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId }
    });
    
    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: 'User not found'
      });
    }
    
    // Удаление хеша пароля из ответа
    const { password_hash, ...userWithoutPassword } = user;
    
    return {
      user: userWithoutPassword
    };
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid token'
    });
  }
});