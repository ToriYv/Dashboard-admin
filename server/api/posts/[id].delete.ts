import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { H3Event } from 'h3';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

// Middleware для защиты всех эндпоинтов
export const config = {
  middleware: true
};

export default defineEventHandler(async (event: H3Event) => {
  // Проверка аутентификации
  const user = event.context.auth;
  
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized'
    });
  }
  
  // Получение ID поста из параметров маршрута
  const id = getRouterParam(event, 'id');
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Post ID is required'
    });
  }
  
  // Проверка существования поста и прав на удаление
  const existingPost = await prisma.post.findUnique({
    where: { id }
  });
  
  if (!existingPost) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Post not found'
    });
  }
  
  // Только администратор может удалять посты
  if (user.role !== 'ADMIN') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden: Only admin can delete posts'
    });
  }
  
  // Удаление поста
  await prisma.post.delete({
    where: { id }
  });
  
  return {
    message: 'Post deleted successfully'
  };
});