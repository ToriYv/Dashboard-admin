import { H3Event } from 'h3';

export default defineEventHandler(async (event: H3Event) => {
  // Установка httpOnly куки с коротким сроком действия для удаления
  setCookie(event, 'auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/'
  });
  
  return {
    success: true
  };
});