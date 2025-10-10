# IchGram - Полнофункциональная E-Commerce платформа

Современная платформа электронной коммерции с real-time функционалом, разработанная с использованием MERN стека (MongoDB, Express, React, Node.js) и TypeScript.

## Обзор проекта

IchGram - это полноценный интернет-магазин с расширенными возможностями социального взаимодействия, системой обмена сообщениями в реальном времени и интегрированной системой оплаты. Проект демонстрирует современные подходы к разработке веб-приложений с использованием контейнеризации и микросервисной архитектуры.

## Основные возможности

### Функционал E-Commerce
- Управление товарами и категориями
- Корзина покупок и оформление заказов
- Интеграция со Stripe для безопасной оплаты
- Webhook для обработки платежных транзакций
- Отслеживание статуса заказов

### Социальные функции
- Система постов (блог/новости)
- Обмен сообщениями в реальном времени (WebSocket)
- Система уведомлений
- Профили пользователей

### Аутентификация и безопасность
- JWT-based аутентификация
- Интеграция с Google OAuth 2.0
- Безопасное хранение паролей (bcrypt)
- Защита роутов и middleware

### Медиа и контент
- Загрузка и хранение изображений через Cloudinary
- Статические файлы (аватары, изображения товаров)
- Оптимизация и обработка медиа

## Технологический стек

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose ODM)
- **Real-time**: Socket.IO
- **Authentication**: JWT, Google OAuth, bcrypt
- **Payments**: Stripe API
- **Email**: Nodemailer, Mailgun
- **Media**: Cloudinary
- **Validation**: Yup

### Frontend
- **Library**: React 19
- **Language**: JavaScript (ES6+)
- **State Management**: Redux Toolkit with Redux Persist
- **UI Framework**: Material-UI (@mui/material)
- **Routing**: React Router v7
- **Forms**: React Hook Form with Yup validation
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Payments**: Stripe.js
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Styling**: Emotion

### DevOps и инструменты
- **Containerization**: Docker & Docker Compose
- **Development**: Nodemon (backend), Vite (frontend)
- **Linting**: ESLint
- **Version Control**: Git

## Структура проекта

```
ich_gram/
├── ich_gram_backend/          # Серверная часть
│   ├── src/
│   │   ├── controllers/       # Контроллеры бизнес-логики
│   │   ├── routers/          # API маршруты
│   │   ├── services/         # Сервисный слой
│   │   ├── middlewares/      # Express middleware
│   │   ├── validation/       # Схемы валидации
│   │   ├── db/              # Конфигурация базы данных
│   │   ├── utils/           # Вспомогательные функции
│   │   ├── server.ts        # Конфигурация Express
│   │   ├── wsServer.ts      # WebSocket сервер
│   │   └── index.ts         # Точка входа
│   ├── public/              # Статические файлы
│   ├── Dockerfile           # Docker конфигурация
│   ├── package.json
│   └── tsconfig.json
│
├── ich_gram_frontend/         # Клиентская часть
│   ├── src/
│   │   ├── pages/           # Страницы приложения
│   │   ├── modules/         # Модули и компоненты
│   │   ├── redux/           # Redux store и slices
│   │   ├── shared/          # Общие компоненты
│   │   ├── assets/          # Статические ресурсы
│   │   └── main.jsx         # Точка входа React
│   ├── public/              # Публичные ресурсы
│   ├── Dockerfile           # Docker конфигурация
│   ├── package.json
│   └── vite.config.js
│
└── docker-compose.yml         # Оркестрация всех сервисов
```

## API Endpoints

### Аутентификация (`/api/auth`)
- POST `/register` - Регистрация нового пользователя
- POST `/login` - Вход в систему
- POST `/google` - Google OAuth аутентификация
- POST `/logout` - Выход из системы

### Пользователи (`/api/users`)
- GET `/` - Получение списка пользователей
- GET `/:id` - Получение пользователя по ID
- PUT `/:id` - Обновление профиля
- DELETE `/:id` - Удаление пользователя

### Товары (`/api/products`)
- GET `/` - Список товаров
- GET `/:id` - Детали товара
- POST `/` - Создание товара (admin)
- PUT `/:id` - Обновление товара (admin)
- DELETE `/:id` - Удаление товара (admin)

### Категории (`/api/categories`)
- GET `/` - Список категорий
- POST `/` - Создание категории
- PUT `/:id` - Обновление категории
- DELETE `/:id` - Удаление категории

### Заказы (`/api/orders`)
- GET `/` - Список заказов
- POST `/` - Создание заказа
- GET `/:id` - Детали заказа
- PUT `/:id` - Обновление статуса

### Посты (`/api/posts`)
- GET `/` - Список постов
- POST `/` - Создание поста
- GET `/:id` - Детали поста
- PUT `/:id` - Обновление поста
- DELETE `/:id` - Удаление поста

### Сообщения (`/api/messages`)
- GET `/` - Список сообщений
- POST `/` - Отправить сообщение
- WebSocket для real-time чата

### Уведомления (`/api/notifications`)
- GET `/` - Список уведомлений
- PUT `/:id/read` - Пометить прочитанным

### Оплата (`/api/payment`)
- POST `/create-payment-intent` - Создание платежного интента
- POST `/payment-webhook` - Webhook для Stripe

## Установка и запуск

### Требования
- Node.js >= 18.x
- npm >= 9.x
- Docker и Docker Compose (опционально)
- MongoDB (если не используете Docker)

### Локальный запуск

#### 1. Клонирование репозитория
```bash
git clone https://github.com/your-username/ich_gram.git
cd ich_gram
```

#### 2. Настройка Backend

```bash
cd ich_gram_backend
npm install
```

Создайте файл `.env` с необходимыми переменными окружения:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ichgram
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret
STRIPE_FRONTEND_URL=http://localhost:5173

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Email
MAILGUN_API_KEY=your_mailgun_key
MAILGUN_DOMAIN=your_domain
EMAIL_FROM=noreply@yourdomain.com
```

Запуск backend:
```bash
npm run dev       # Режим разработки
npm run build     # Сборка для production
npm start         # Production запуск
```

#### 3. Настройка Frontend

```bash
cd ../ich_gram_frontend
npm install
```

Создайте файл `.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

Запуск frontend:
```bash
npm run dev       # Режим разработки
npm run build     # Сборка для production
npm run preview   # Просмотр production сборки
```

### Запуск через Docker

```bash
# Из корневой директории проекта
docker-compose up --build

# Или в фоновом режиме
docker-compose up -d
```

Приложение будет доступно по адресам:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

Остановка контейнеров:
```bash
docker-compose down
```

## Конфигурация Docker

Проект включает полную Docker конфигурацию с тремя сервисами:

- **backend**: Node.js API сервер (порт 5000)
- **frontend**: React приложение с Vite (порт 5173)
- **mongo**: MongoDB база данных (порт 27017)

Все сервисы подключены к общей сети `app-network` для внутренней коммуникации.

## Разработка

### Backend
```bash
cd ich_gram_backend
npm run dev  # Автоматический перезапуск при изменениях (nodemon)
```

### Frontend
```bash
cd ich_gram_frontend
npm run dev  # Hot Module Replacement (HMR)
```

### Линтинг
```bash
# Frontend
npm run lint
```

## Deployment

### Production сборка

Backend:
```bash
cd ich_gram_backend
npm run build
npm start
```

Frontend:
```bash
cd ich_gram_frontend
npm run build
# Готовая сборка в папке dist/
```

### Рекомендации для production
- Используйте переменные окружения для всех конфиденциальных данных
- Настройте HTTPS для безопасной передачи данных
- Включите rate limiting для защиты API
- Настройте CORS правильно
- Используйте CDN для статических файлов
- Настройте мониторинг и логирование
- Регулярно обновляйте зависимости

## Безопасность

Проект использует следующие практики безопасности:
- JWT токены для аутентификации
- Bcrypt для хеширования паролей
- CORS настройки
- Валидация входящих данных (Yup)
- Защищенные маршруты с middleware
- Environment variables для sensitive data
- Stripe webhook signature verification

## Лицензия

ISC License

## Автор

Разработано как финальный проект курса Node.js

## Благодарности

- [Express.js](https://expressjs.com/)
- [React](https://react.dev/)
- [MongoDB](https://www.mongodb.com/)
- [Socket.IO](https://socket.io/)
- [Material-UI](https://mui.com/)
- [Stripe](https://stripe.com/)
- [Cloudinary](https://cloudinary.com/)

---

**Примечание**: Этот проект создан в учебных целях и демонстрирует возможности современных веб-технологий.
