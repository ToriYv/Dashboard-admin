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

// Схема валидации для обновления поста
const updatePostSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long').optional(),
  content: z.string().min(1, 'Content is required').optional(),
  status: z.enum(['draft', 'published']).optional(),
  categoryId: z.string().optional(),
  tagIds: z.array(z.string()).optional()
});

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
  
  // Получение и валидация тела запроса
  const body = await readBody(event);
  const parsedBody = updatePostSchema.parse(body);
  
  // Проверка существования поста и прав на редактирование
  const existingPost = await prisma.post.findUnique({
    where: { id }
  });
  
  if (!existingPost) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Post not found'
    });
  }
  
  // Пользователь может редактировать только свои посты, администратор может редактировать любые
  if (existingPost.user_id !== user.userId && user.role !== 'ADMIN') {
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden: You can only edit your own posts'
    });
  }
  
  // Подготовка данных для обновления
  const updateData: any = {};
  
  if (parsedBody.title !== undefined) updateData.title = parsedBody.title;
  if (parsedBody.content !== undefined) updateData.content = parsedBody.content;
  if (parsedBody.status !== undefined) updateData.status = parsedBody.status;
  
  // Обновление категории
  if (parsedBody.categoryId !== undefined) {
    if (parsedBody.categoryId) {
      updateData.category = { connect: { id: parsedBody.categoryId } };
    } else {
      updateData.category = { disconnect: true };
    }
  }
  
  // Обновление тегов
  if (parsedBody.tagIds !== undefined) {
    // Получение текущих связей с тегами
    const currentPostTags = await prisma.postTag.findMany({
      where: { post_id: id },
      select: { tag_id: true }
    });
    
    const currentTagIds = currentPostTags.map(pt => pt.tag_id);
    const newTagIds = parsedBody.tagIds || [];
    
    // Определение тегов для удаления и добавления
    const tagsToDelete = currentTagIds.filter(tagId => !newTagIds.includes(tagId));
    const tagsToAdd = newTagIds.filter(tagId => !currentTagIds.includes(tagId));
    
    // Удаление связей с тегами, которые больше не нужны
    if (tagsToDelete.length > 0) {
      await prisma.postTag.deleteMany({
        where: {
          post_id: id,
          tag_id: { in: tagsToDelete }
        }
      });
    }
    
    // Добавление новых связей с тегами
    if (tagsToAdd.length > 0) {
      await prisma.postTag.createMany({
        data: tagsToAdd.map((tagId: string) => ({
          post_id: id,
          tag_id: tagId
        }))
      });
    }
  }
  
  // Обновление поста
  const post = await prisma.post.update({
    where: { id },
    data: updateData,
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