# Инструкция

## Запуск через Docker

Есть два варианта запуска: production-сборка и dev-режим с горячей перезагрузкой.

### Production (build)

Сборка и запуск образа из `docker/build/dockerfile` через `docker compose`:

```bash
docker compose -f docker/build/docker-compose.yml up --build
```

Приложение будет доступно на `http://localhost:3000`.

### Dev (редактирование кода)

Dev-режим поднимается через docker-compose из `docker/dev` (там есть монтирование кода и HMR):

```bash
docker compose -f docker/dev/docker-compose.yml up --build
```

Если порт другой — смотри настройки в `docker/dev/docker-compose.yml`.

## Классический запуск без Docker (Node.js + npm)

1. Установить зависимости:

```bash
npm install
```

2. Запустить dev-режим:

```bash
npm run dev
```
