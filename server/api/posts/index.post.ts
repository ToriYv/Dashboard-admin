import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { H3Event } from 'h3';
import { z } from 'zod';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

// Middleware для защиты всех эндпоинтов
export const config = {
  middleware: true
};

// Схема валидации для создания поста
const createPostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  content: z.string().min(1, 'Content is required'),
  status: z.enum(['draft', 'published']).optional().default('draft'),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).optional()
});

export default defineEventHandler(async (event: H3Event) => {
  // Проверка аутентификации (пользователь должен быть в контексте после middleware)
  const user = event.context.auth;
  
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized'
    });
  }
  
  // Только зарегистрированные пользователи могут создавать посты
  // (проверка уже выполняется через middleware)
  
  // Получение и валидация тела запроса
  const body = await readBody(event);
  const parsedBody = createPostSchema.parse(body);
  
  // Создание поста
  const postData = {
    title: parsedBody.title,
    content: parsedBody.content,
    status: parsedBody.status,
    user_id: user.userId,
    category: parsedBody.categoryId ? { connect: { id: parsedBody.categoryId } } : undefined,
    postTags: parsedBody.tagIds ? { 
      create: parsedBody.tagIds.map((tagId: string) => ({
        tag: { connect: { id: tagId } }
      })) 
    } : undefined
  };

  // Удаление undefined полей
  Object.keys(postData).forEach(key => {
    if (postData[key] === undefined) {
      delete postData[key];
    }
  });

  const post = await prisma.post.create({
    data: postData,
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true
        }
      },
      category: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      },
      postTags: {
        include: {
          tag: {
            select: {
              id: true,
              name: true,
              slug: true
            }
          }
        }
      }
    }
  });

  // Форматирование ответа
  const formattedPost = {
    ...post,
    tags: post.postTags.map(pt => pt.tag),
    category: post.category
  };
  delete formattedPost.postTags;
  
  return formattedPost;
});