# LESSON-6 — Работа с роутами и защита маршрутов

Ветка `lesson-6-routes`

В [роутере приложения](src/app/router/routes.tsx) маршруты описаны через `BrowserRouter`, `Routes` и `Route`. Страницы `/public` и `/login` открыты для всех. Профиль `/profile` и список задач `/task` доступны после входа.

## Запуск

```sh
npm ci && npm run dev
```

Откройте [профиль](http://localhost:3000/profile) без авторизации. Приложение перенаправит вас на страницу входа. Для входа нужна учётная запись [учебного API](https://api.v2.react-learning.ru/api).

Сборка и проверка кода

```sh
npm run build
npm run lint
```

## Чек-лист

**1. [ProtectedRoute](src/features/auth-routing/ui/protected-route.tsx) и [useAuth](src/features/auth-routing/model/use-auth.ts) — 3 балла**

- [x] Хук `useAuth` читает [AuthContext](src/features/auth-routing/model/auth-context.ts) через `useContext`. Если токен есть, `ProtectedRoute` выводит вложенную страницу через `Outlet` — 1 балл.
- [x] Если токена нет, `<Navigate to="/login" replace />` заменяет адрес защищённой страницы в истории браузера на `/login` — 1 балл.
- [x] При обновлении страницы [AppProviders](src/app/providers/app-providers.tsx) восстанавливает токен из `localStorage` до первой проверки маршрута — 1 балл.

**2. [LoginPage](src/pages/login-page/ui/login-page.tsx) — 3 балла**

- [x] В [форме входа](src/features/login/ui/login-form.tsx) обязательны email и пароль. Форма асинхронно отправляет [POST /auth/login](src/features/login/api/login-api.ts). После успешного ответа токен `accessToken` сохраняется в `localStorage` по ключу `user` — 1 балл.
- [x] Страница передаёт в форму метод `setUser` из `useAuth`. После входа обновляется контекст, и в [меню](src/widgets/main-menu/ui/main-menu.tsx) появляются ссылки на профиль и задачи — 1 балл.
- [x] После успешного входа приложение перенаправляет пользователя на `/profile` — 1 балл.

**3. [ProfilePage](src/pages/profile-page/ui/profile-page.tsx) — 3 балла**

- [x] При прямом переходе на `/profile` без токена открывается форма входа. Запрос профиля не отправляется — 1 балл.
- [x] RTK Query отправляет [GET /users/me](src/entities/user/api/user-api.ts) с токеном в [заголовке Authorization](src/shared/api/base-api.ts). На странице отображается имя из поля `name` ответа — 1 балл.
- [x] После F5 пользователь остаётся на `/profile`. Приложение повторно запрашивает профиль и отображает имя — 1 балл.

**Бонус. [PublicPage](src/pages/public-page/ui/public-page.tsx) и выход из аккаунта — 3 балла**

Маршрут `/public` доступен до входа и после авторизации.

- [x] Кнопка «Выйти» в профиле удаляет ключ `user` из `localStorage`, очищает состояние авторизации в контексте и сбрасывает кеш RTK Query для учебного API — 1 балл.
- [x] После выхода открывается `/login`, а в меню снова появляется ссылка для входа — 1 балл.
- [x] После выхода ни кнопка «Назад», ни прямой переход на `/profile` не дают доступа к профилю без повторного входа — 1 балл.

## Проверка

Сборка и ESLint прошли без ошибок. Сценарии авторизации проверены в jsdom на тестовых ответах API. При ответе 401 на запрос входа форма показала сообщение об ошибке. При повторном запуске приложения с сохранённым токеном профиль загрузился заново. При смене аккаунта без перезагрузки приложение повторно выполнило `GET /users/me` и показало имя второго пользователя.

## Не сделано / вопросы

Все пункты основной и бонусной частей выполнены. Открытых вопросов нет.
