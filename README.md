# 📱 Telegram Auth & Messaging Service

Универсальный сервис для авторизации в Telegram и отправки сообщений по номеру телефона.

## 📁 Структура проекта

* **/server** — Backend на Node.js (Express + GramJS)
* **/client** — Frontend (React)

---

## 🚀 Инструкция по запуску

### 1. Настройка окружения
В папке `server` создайте файл `.env`:
```env
API_ID=ваш_api_id
API_HASH=ваш_api_hash
PORT=8000
```

### 2. Запуск client
```client
cd client
npm install
npm run dev
```

### 3. Запуск server
```server
cd server
npm install
npm run start
```
