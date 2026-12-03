# carfolio-front

Фронтенд Carfolio — анкеты автомобилей. Бэкенд: [FILA7gh/carfolio](https://github.com/FILA7gh/carfolio) (`car-service`).

**Стек:** React 19, TypeScript, Vite, Tailwind CSS 4, Vitest + Testing Library, oxlint.

## Запуск локально

Нужен Node 26 (`.nvmrc`) и запущенный `car-service` на `http://localhost:8000`.

```sh
npm install
npm run dev          # http://localhost:5173, /api проксируется на бэкенд
```

Адрес бэкенда для dev-сервера меняется переменной `API_PROXY_TARGET` (см. `.env.example`).

## Команды

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер |
| `npm run lint` | oxlint, предупреждения считаются ошибками |
| `npm run typecheck` | проверка типов |
| `npm test` | тесты |
| `npm run build` | сборка в `dist/` |

## Docker

Образ собирает статику и отдаёт её через nginx. Запросы `/api/*` nginx проксирует на `API_UPSTREAM` (по умолчанию `http://car:8000` — имя сервиса из docker compose бэкенда).

```sh
docker build -t carfolio-front .
docker run -p 3000:80 -e API_UPSTREAM=http://host.docker.internal:8000 carfolio-front
```

## CI/CD

`.github/workflows/ci-cd.yml`:

- **на каждый PR и push** — lint, typecheck, тесты, сборка;
- **на push в `main` и теги `v*`** — после проверок собирается Docker-образ и публикуется в GitHub Container Registry: `ghcr.io/fila7gh/carfolio-front` (теги `latest`, `sha-…`, версия из тега).

## Структура

```
src/
  api/         клиент к бэкенду, запросы, тексты ошибок
  components/  CarForm (анкета), PlateInput (поле госномера)
  lib/         утилиты (нормализация номера)
```
