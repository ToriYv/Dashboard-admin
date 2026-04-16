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

// Получение пользователя из контекста
const getUser = (event: H3Event) => {
  return event.context.auth || null;
};

// Схема валидации для параметров запроса
const querySchema = z.object({
  page: z.string().optional().default('1'),
  limit: z.string().optional().default('10'),
  search: z.string().optional(),
});

export default defineEventHandler(async (event: H3Event) => {
  // Валидация параметров запроса
  const query = getQuery(event);
  const parsedQuery = querySchema.parse(query);
  
  const page = parseInt(parsedQuery.page);
  const limit = parseInt(parsedQuery.limit);
  const search = parsedQuery.search;
  
  // Вычисление offset
  const offset = (page - 1) * limit;
  
  // Условия фильтрации
  const where: any = {};
  
  // Все пользователи могут видеть опубликованные посты
  // Авторизованные пользователи могут видеть свои черновики
  if (user) {
    where.AND = [
      {
        OR: [
          { status: 'published' },
          { 
            status: 'draft', 
            user_id: user.userId 
          }
        ]
      }
    ];
  } else {
    // Неавторизованные пользователи видят только опубликованные посты
    where.status = 'published';
  }
  
  // Поиск по заголовку и содержанию
  if (search) {
    where.AND.push({
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ]
    });
  }
  
  // Получение постов с пагинацией
  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      skip: offset,
      take: limit,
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
      },
      orderBy: {
        created_at: 'desc'
      }
    }),
    prisma.post.count({ where })
  ]);
  
  // Вычисление метаданных пагинации
  const totalPages = Math.ceil(total / limit);
  
  // Преобразование данных для удобного использования на клиенте
  const formattedPosts = posts.map(post => ({
    ...post,
    tags: post.postTags.map(pt => pt.tag),
    category: post.category
  }));

  // Удаление postTags из результата
  formattedPosts.forEach(post => {
    delete post.postTags;
  });

  return {
    data: formattedPosts,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasPrevious: page > 1,
      hasNext: page < totalPages
    }
  };
});