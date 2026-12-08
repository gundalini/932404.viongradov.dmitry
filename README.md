# Лабораторная работа №6. Погода PWA

**Вариант 6 - «Погода по городу» (mock API)**

Выполнил: Виноградов Дмитрий, группа 932404.

## Что было реализовано

- Express-сервер на Node.js.
- Раздача статических файлов из папки `public`.
- Маршруты `/`, `/about` и `/api/weather/:city`.
- Mock-данные о погоде для 5 городов: Moscow, London, Tokyo, Berlin, Paris.
- Обработка параметра пути `:city` и query-параметра `units`.
- JSON-ответы и обработка ошибки `404` для неизвестного города.
- PWA: манифест с иконками и service worker для офлайн-режима.

## Технологии которые были использованы:

- Node.js
- Express 5.3.0
- HTML, CSS, JavaScript
- Web App Manifest
- Service Worker

## Запуск

```powershell
npm install
npm start
```

Приложение доступно по адресу:

```text
http://localhost:3000
```

## Маршруты

| Метод | Маршрут | Назначение |
|---|---|---|
| GET | `/` | Главная страница |
| GET | `/about` | Страница «О проекте» |
| GET | `/api/weather/:city` | Погода по городу |

Query-параметр `?units=metric` возвращает температуру в градусах Цельсия,
`?units=imperial` — в градусах Фаренгейта.

## Пример запроса

```text
GET http://localhost:3000/api/weather/Moscow?units=imperial
```

Ответ:

```json
{
  "city": "Moscow",
  "temp": 73,
  "units": "F",
  "condition": "clear"
}
```

Если город не найден:

```text
GET http://localhost:3000/api/weather/Atlantis
```

Статус `404`, ответ:

```json
{
  "error": "City not found"
}
```

## Реализация PWA и офлайн-режим

В HTML подключён `manifest.json`, который задаёт имя приложения, иконки,
стартовый URL и режим отображения `standalone`.

Service worker `sw.js` при установке кеширует страницы и статику:
`/`, `/about`, `style.css`, `app.js`, `manifest.json` и иконки.
Используется стратегия Cache First: сначала кеш, затем сеть.

После первой онлайн-загрузки страницы и статика открываются без сети.
Для получения новых данных погоды требуется соединение с сервером.
