# MineVideo Studio v1

Мобильная iPhone-ориентированная веб-версия MineVideo Studio.

## Что уже работает без backend
- навигация между экранами;
- быстрый старт: фото / реклама / Reels / мини-фильм;
- новый проект;
- выбор длительности до 5 минут;
- выбор формата;
- AI-режиссёр;
- выбор фото из галереи iPhone;
- раскадровка;
- экран генерации;
- монтаж / timeline;
- PWA manifest для добавления на экран «Домой».

## Публикация на GitHub Pages
### Вариант A — Pages из ветки
1. Создать публичный репозиторий `minevideo-studio`.
2. Загрузить содержимое этого проекта в корень репозитория.
3. Settings → Pages.
4. Build and deployment → Source → Deploy from a branch.
5. Branch: `main`, Folder: `/ (root)`.
6. Save.
7. Открыть выданный GitHub Pages URL.

### Вариант B — GitHub Actions
В проект уже добавлен `.github/workflows/pages.yml`.
В Settings → Pages выберите Source → GitHub Actions.

## Следующий этап: реальная генерация
GitHub Pages — только статический frontend. API-ключи AI-провайдеров нельзя безопасно хранить в `js/app.js`.

Нужен backend/API gateway:
iPhone → MineVideo Studio → backend → AI Router → video provider → result MP4 → iPhone.

Backend будет выбирать движок по задаче:
- Image → Video
- Text → Video
- рекламный ролик
- персонаж/говорящая голова
- озвучка
- субтитры
- upscale

API-ключи должны храниться только на backend.

## Важное
Сайт GitHub Pages публично доступен в интернете. Не помещайте туда секретные ключи, токены или персональные данные.
