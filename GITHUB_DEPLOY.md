# Инструкция по загрузке проекта на GitHub

## Быстрый способ (рекомендуется)

**Просто запустите файл `setup-git.bat`** - он выполнит все команды автоматически!

Или выполните команды вручную:

## Шаг 1: Инициализация Git репозитория

Откройте терминал в VS Code (Ctrl + ~) или Git Bash в директории проекта и выполните:

```bash
git init
git add src/ public/ *.json *.js *.html *.md *.ps1 .gitignore
git commit -m "Initial commit: Интернет магазин садовых принадлежностей"
```

## Шаг 2: Создание репозитория на GitHub

1. Перейдите на https://github.com/new
2. Заполните:
   - **Repository name**: например, `garden-shop` или `практика-фронт`
   - **Description**: "Интернет магазин садовых принадлежностей"
   - Выберите **Public** или **Private**
   - **НЕ** добавляйте README, .gitignore или лицензию (они уже есть)
3. Нажмите **Create repository**

## Шаг 3: Подключение к GitHub

После создания репозитория GitHub покажет вам команды. Выполните:

```bash
git branch -M main
git remote add origin https://github.com/ВАШ_USERNAME/ВАШ_РЕПОЗИТОРИЙ.git
git push -u origin main
```

**Важно:** Замените `ВАШ_USERNAME` и `ВАШ_РЕПОЗИТОРИЙ` на реальные значения.

## Шаг 4: Обновление ссылки в Footer

После загрузки на GitHub обновите ссылку в файле `src/components/Footer/Footer.jsx`:

Замените:
```jsx
href="https://github.com/your-username/your-repo"
```

На реальный URL вашего репозитория:
```jsx
href="https://github.com/ВАШ_USERNAME/ВАШ_РЕПОЗИТОРИЙ"
```

## Полезные команды Git

- `git status` - проверить статус изменений
- `git add .` - добавить все изменения
- `git commit -m "описание изменений"` - создать коммит
- `git push` - отправить изменения на GitHub
- `git pull` - получить изменения с GitHub

