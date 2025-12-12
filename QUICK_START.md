# 🚀 Быстрая загрузка на GitHub

## Выполните эти команды в терминале VS Code:

1. **Откройте терминал в VS Code** (Ctrl + ~)

2. **Выполните команды по порядку:**

```bash
# Инициализация репозитория
git init

# Добавление файлов проекта
git add src/ public/ package.json package-lock.json vite.config.js index.html README.md SETUP.md PROJECT_STRUCTURE.md NO_BACKEND.md GITHUB_DEPLOY.md .gitignore

# Создание коммита
git commit -m "Initial commit: Интернет магазин садовых принадлежностей"

# Настройка ветки
git branch -M main

# Подключение к GitHub
git remote add origin https://github.com/mugushka/-garden-shop.git

# Отправка на GitHub
git push -u origin main
```

**Готово!** Ваш проект теперь на GitHub: https://github.com/mugushka/-garden-shop

---

**Примечание:** Если при выполнении `git push` запросит авторизацию, используйте Personal Access Token вместо пароля.

