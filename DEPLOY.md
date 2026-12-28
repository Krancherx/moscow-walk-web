# Как задеплоить на GitHub Pages

## Шаг 1: Создайте репозиторий на GitHub

1. Зайдите на https://github.com
2. Нажмите "+" → "New repository"
3. Назовите репозиторий (например: `moscow-walk-web`)
4. Сделайте публичным (Public)
5. Нажмите "Create repository"

## Шаг 2: Инициализируйте Git и загрузите код

Откройте терминал в папке `moscow-walk-web`:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ВАШ_ЮЗЕРНЕЙМ/moscow-walk-web.git
git push -u origin main
```

## Шаг 3: Включите GitHub Pages

1. Откройте репозиторий на GitHub
2. Перейдите в Settings → Pages
3. В "Source" выберите "GitHub Actions"
4. Сохраните

## Шаг 4: Добавьте base путь в vite.config.js

Откройте `vite.config.js` и добавьте `base`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/moscow-walk-web/', // замените на имя вашего репозитория
})
```

## Шаг 5: Закоммитьте и запушьте изменения

```bash
git add vite.config.js
git commit -m "Add base path for GitHub Pages"
git push
```

## Шаг 6: Дождитесь деплоя

1. На GitHub перейдите в вкладку "Actions"
2. Увидите процесс деплоя (зелёная галочка когда завершится)
3. Через 1-2 минуты приложение будет доступно по ссылке:
   ```
   https://ВАШ_ЮЗЕРНЕЙМ.github.io/moscow-walk-web/
   ```

## Локальный запуск

Для локальной разработки:

```bash
npm install
npm run dev
```

Откройте http://localhost:5173

## Сборка для продакшена

```bash
npm run build
```

Файлы будут в папке `dist/`
