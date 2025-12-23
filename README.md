# Lab 8 – Angular приклади

Потрібен Node.js та Angular CLI (`npm install -g @angular/cli`). Перед запуском кожного проєкту виконайте `npm install` у його теці.

## 1) angular-todo (CLI, standalone)
- Файли: `package.json`, `angular.json`, `tsconfig*.json`, `src/**`.
- Запуск:
  ```bash
  cd Lab_8/angular-todo
  npm install
  npm start        # ng serve
  ```
- Перегляд: http://localhost:4200 — список завдань з додаванням, відміткою виконання, фільтрами (all/active/completed), видаленням, очищенням виконаних. Стан зберігається у `localStorage`.

## 2) app_hello_my_friend_angular (CLI, standalone)
- Файли: аналогічна структура, мінімальний компонент.
- Запуск:
  ```bash
  cd Lab_8/app_hello_my_friend_angular
  npm install
  npm start
  ```
- Перегляд: http://localhost:4200 — повідомлення «Привіт, мій друже!» зі стилем.

## Базові команди
- Дев-сервер: `npm start` або `ng serve --open`
- Прод-збірка: `ng build` (результат у `dist/`)
- Зупинка сервера: `Ctrl+C`
