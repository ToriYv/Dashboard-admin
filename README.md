# Admin Dashboard

Админ-панель на Nuxt 4 с Prisma, PostgreSQL и JWT-аутентификацией.

## Технологии

- **Frontend**: Nuxt 4, Vue 3, Tailwind CSS
- **Backend**: Nitro (встроенный в Nuxt)
- **База данных**: PostgreSQL
- **ORM**: Prisma
- **Аутентификация**: JWT с bcrypt
- **Валидация**: Zod
- **Контейнеризация**: Docker, Docker Compose

## Установка и запуск

### Локальная разработка

1. Установите зависимости:
```bash
pnpm install
```

2. Настройте переменные окружения:
```bash
cp .env.example .env
```

3. Запустите приложение:
```bash
pnpm dev
```

Приложение будет доступно по адресу `http://localhost:3000`.

### Через Docker

1. Запустите контейнеры:
```bash
make up
```

2. Выполните миграции:
```bash
make migrate
```

3. Запустите seed (создание администратора):
```bash
make seed
```

4. Просмотр логов:
```bash
make logs
```

5. Остановка контейнеров:
```bash
make down
```

## Структура проекта

```
├── app/
│   └── generated/          # Сгенерированный Prisma Client
├── components/              # Повторяющиеся компоненты (UTable)
├── composables/             # Composables (useAuth)
├── pages/                   # Страницы приложения
│   ├── admin/
│   │   ├── index.vue        # Дашборд
│   │   ├── posts/
│   │   │   ├── index.vue    # Список постов
│   │   │   └── new.vue      # Форма создания поста
│   │   └── users/
│   │       └── index.vue    # Список пользователей
├── prisma/
│   ├── schema.prisma        # Схема Prisma
│   └── seed.ts              # Seed-скрипт
├── server/
│   ├── api/
│   │   ├── auth/            # Эндпоинты аутентификации
│   │   └── posts/           # CRUD эндпоинты для постов
│   └── middleware/
│       └── auth.ts          # Middleware для аутентификации
├── .env                     # Переменные окружения
├── .env.example             # Пример переменных окружения
├── docker-compose.yml       # Конфигурация Docker Compose
├── Dockerfile               # Dockerfile для продакшн-сборки
├── Makefile                 # Makefile для управления контейнерами
└── README.md                # Этот файл
```

## API Эндпоинты

### Аутентификация
- `POST /api/auth/register` - Регистрация пользователя
- `POST /api/auth/login` - Вход в систему (возвращает JWT токен)

### Посты
- `GET /api/posts` - Получение списка постов (с пагинацией)
- `POST /api/posts` - Создание поста
- `PUT /api/posts/:id` - Обновление поста
- `DELETE /api/posts/:id` - Удаление поста

## Админ-панель

Админ-панель доступна по адресу `/admin` и защищена через JWT-аутентификацию.

### Права доступа
- **Администратор (ADMIN)**: полный доступ ко всем функциям
- **Пользователь (USER)**: может создавать и редактировать свои посты, но не может удалять

### Страницы
- `/admin` - Дашборд со статистикой
- `/admin/posts` - Управление постами
- `/admin/posts/new` - Создание нового поста
- `/admin/users` - Управление пользователями

## Переменные окружения

Создайте файл `.env` на основе `.env.example`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/nuxtapp
PGADMIN_DEFAULT_EMAIL=admin@example.com
PGADMIN_DEFAULT_PASSWORD=admin
NUXT_PORT=3000
NUXT_HOST=0.0.0.0
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

**Важно**: Замените `JWT_SECRET` на надежный секретный ключ в продакшене.

## Docker

Проект использует двухстадийную сборку Docker с оптимизацией для продакшена.

### Makefile команды
- `make up` - Запуск контейнеров
- `make down` - Остановка контейнеров
- `make logs` - Просмотр логов
- `make migrate` - Выполнение миграций Prisma
- `make seed` - Запуск seed-скрипта
- `make clean` - Полная очистка (включая тома)

## Миграции и Seed

1. Создание миграции:
```bash
npx prisma migrate dev --name <name>
```

2. Запуск seed-скрипта:
```bash
npx prisma db seed
```

Seed-скрипт создает администратора с:
- Email: admin@example.ru
- Пароль: Admin123

## Разработка

После запуска `pnpm dev`, приложение будет доступно по адресу `http://localhost:3000`.

Используйте `Shift + Option + D` в браузере для открытия DevTools Nuxt.

## Production

```bash
# Сборка
pnpm build

# Предварительный просмотр
pnpm preview
```

После сборки приложение будет доступно по адресу `http://localhost:3000`.