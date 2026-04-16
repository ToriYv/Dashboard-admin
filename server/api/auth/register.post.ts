import { PrismaClient } from '@generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcrypt';
import { H3Event } from 'h3';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL || 'postgresql://user:password@localhost:5432/nuxtapp' })
});

export default defineEventHandler(async (event: H3Event) => {
  const body = await readBody(event);
  
  // Валидация входных данных
  if (!body.email || !body.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email and password are required'
    });
  }
  
  // Валидация email
  const emailRegex = /^[\\w\\-\\.]+@([\\w\\-]\\.)+[\\w\\-]{2,4}$/;
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email format'
    });
  }
  
  // Валидация пароля
  if (body.password.length < 8) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Password must be at least 8 characters long'
    });
  }
  
  if (!/[a-zA-Z]/.test(body.password) || !/[0-9]/.test(body.password)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Password must contain at least one letter and one digit'
    });
  }
  
  // Проверка существования пользователя
  const existingUser = await prisma.user.findUnique({
    where: { email: body.email }
  });
  
  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User with this email already exists'
    });
  }
  
  // Хеширование пароля
  const hashedPassword = await bcrypt.hash(body.password, 10);
  
  // Создание пользователя
  const user = await prisma.user.create({
    data: {
      email: body.email,
      password_hash: hashedPassword,
      role: body.role || 'USER'
    }
  });
  
  // Удаление хеша пароля из ответа
  const { password_hash, ...userWithoutPassword } = user;
  
  return {
    user: userWithoutPassword
  };
});