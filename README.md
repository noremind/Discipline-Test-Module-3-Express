# EventHub

Полноценный учебный проект: REST API на Express.js + клиент на Vite.

## Запуск

1. Установить зависимости (из корня проекта):
```
npm install
npm run install-all
```

2. Запустить backend и frontend одной командой:
```
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## Описание добавленных функций

Добавлены CRUD-эндпоинты для сущности `products`:
- GET /products
- GET /products/:id
- POST /products
- PUT /products/:id
- DELETE /products/:id

Фронтенд содержит форму для добавления/редактирования товара и кнопки удаления.
