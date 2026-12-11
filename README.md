# Лабораторная работа №7. Работа с базой данных (SQLite) и CRUD-операции

**Вариант 6 - «Комментарии к посту» **

Выполнил: Виноградов Дмитрий, группа 932404.

## Что реализовали

- Express-сервер на Node.js.
- База данных SQLite (файл `data/comments.db`, создаётся автоматически).
- Таблица `comments` с полями `id`, `post_id`, `author`, `content`, `created_at`.
- Модульные функции работы с БД в отдельном файле `db.js`:
  создание, чтение (с фильтром), чтение по id и удаление.
- REST-маршруты `/api/comments`.
- Демонстрационная страница для ручной проверки CRUD в браузере.
- Сортировка комментариев по дате (новые сверху).
- Валидация: пустой `content` → `400`, несуществующий `post_id` допустим.
  создание и удаление.

## Технологии

- Node.js (v22.5+ — для встроенного модуля `node:sqlite`)
- Express 5.3
- Встроенный SQLite

## Структура проекта

```text
lab7/
├─ package.json
├─ db.js              # схема БД и модульные CRUD-функции
├─ server.js          # Express-приложение и маршруты
├─ data/
│  └─ comments.db     # создаётся при первом запуске
├─ public/
│  ├─ index.html
│  ├─ app.js
│  └─ style.css
└─ README.md
```



| Поле | Тип | Описание |
|---|---|---|
| `id` | INTEGER PRIMARY KEY AUTOINCREMENT | Идентификатор комментария |
| `post_id` | INTEGER | Идентификатор поста (не проверяется на существование) |
| `author` | TEXT | Автор (по умолчанию `Anonymous`) |
| `content` | TEXT NOT NULL | Текст комментария (не может быть пустым) |
| `created_at` | DATETIME DEFAULT CURRENT_TIMESTAMP | Дата создания |

## Маршруты

| Метод | Маршрут | Назначение |
|---|---|---|
| GET | `/api/comments` | Список всех комментариев (по дате, новые сверху) |
| GET | `/api/comments?post_id=5` | Комментарии конкретного поста |
| POST | `/api/comments` | Создание комментария |
| DELETE | `/api/comments/:id` | Удаление комментария по id |

## Запросы

Создание комментария:

```text
POST http://localhost:3001/api/comments
Content-Type: application/json

{
  "post_id": 5,
  "author": "Кто-то",
  "content": "проверка"
}
```

Ответ `201 Created`:

```json
{
  "id": 1,
  "post_id": 5,
  "author": "Кто-то???",
  "content": "проверка",
  "created_at": "2026-12-11 10:00:00"
}
```

Пустой `content` — ошибка `400`:

```json
{
  "error": "content is required"
}
```

Фильтр по посту:

```text
GET http://localhost:3001/api/comments?post_id=5
```

Ответ — массив комментариев этого поста.

Удаление:

```text
DELETE http://localhost:3001/api/comments/1
```

Ответ `200 OK`:

```json
{
  "message": "Comment deleted",
  "id": 1
}
```

Удаление несуществующего комментария — `404`:

```json
{
  "error": "Comment not found"
}
```

## Демонстрация работы

Ниже — как это выглядит в браузере.

### Главная страница
<img src="screenshots/01-main.png" alt="Главная страница" width="760">

### Добавление комментария
<img src="screenshots/02-create.png" alt="Добавление комментария" width="760">

### Фильтр по ID поста
<img src="screenshots/03-filter.png" alt="Фильтр по посту" width="760">

### Ошибка валидации (400)
<img src="screenshots/04-error.png" alt="Ошибка валидации" width="760">


