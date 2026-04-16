# Makefile для управления Docker-контейнерами

# Переменные
COMPOSE_FILE := docker-compose.yml
COMPOSE_CMD := docker-compose -f $(COMPOSE_FILE)

# Цель по умолчанию
.PHONY: help
help:
	@echo "Доступные команды:"
	@echo "  make up      - Запустить контейнеры"
	@echo "  make down    - Остановить и удалить контейнеры"
	@echo "  make logs    - Просмотр логов"
	@echo "  make migrate - Выполнить миграции Prisma"

# Запуск контейнеров
.PHONY: up
up:
	$(COMPOSE_CMD) up --build -d
	@echo "Контейнеры запущены в фоновом режиме"

# Остановка и удаление контейнеров
.PHONY: down
down:
	$(COMPOSE_CMD) down
	@echo "Контейнеры остановлены и удалены"

# Просмотр логов
.PHONY: logs
logs:
	$(COMPOSE_CMD) logs -f

# Выполнение миграций Prisma
.PHONY: migrate
migrate:
	$(COMPOSE_CMD) exec app npx prisma migrate dev --name production
	@echo "Миграции выполнены"

# Выполнение seed
.PHONY: seed
seed:
	$(COMPOSE_CMD) exec app npx prisma db seed
	@echo "Seed выполнен"

# Очистка
.PHONY: clean
clean:
	$(COMPOSE_CMD) down -v --remove-orphans
	@echo "Все контейнеры, тома и орфанные ресурсы удалены"