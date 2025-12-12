import styles from './ErrorDisplay.module.css'

function ErrorDisplay({ error, apiUrl }) {
  const isNetworkError = error?.includes('Не удалось подключиться к серверу') || 
                         error?.includes('Network Error')

  return (
    <div className={styles.errorContainer}>
      <div className={styles.errorBox}>
        <h3 className={styles.errorTitle}>Ошибка загрузки</h3>
        <p className={styles.errorMessage}>{error}</p>
        
        {isNetworkError && (
          <div className={styles.troubleshooting}>
            <h4 className={styles.troubleshootingTitle}>Как исправить:</h4>
            <ol className={styles.steps}>
              <li>
                <strong>Убедитесь, что бэкенд запущен</strong>
                <p>Проверьте, что сервер бэкенда работает. Откройте в браузере:</p>
                <code className={styles.code}>{apiUrl || 'http://localhost:3001'}/categories</code>
                <p className={styles.note}>
                  ⚠️ Если страница не загружается, значит бэкенд не запущен. 
                  Запустите бэкенд сервер согласно инструкциям в readme.md бэкенда.
                </p>
              </li>
              <li>
                <strong>Проверьте файл .env</strong>
                <p>В корне проекта должен быть файл .env со строкой:</p>
                <code className={styles.code}>VITE_API_URL={apiUrl || 'http://localhost:3001'}</code>
              </li>
              <li>
                <strong>Перезапустите фронтенд</strong>
                <p>После создания или изменения .env файла перезапустите dev-сервер:</p>
                <code className={styles.code}>npm run dev</code>
              </li>
            </ol>
            {apiUrl && (
              <div className={styles.apiInfo}>
                <p>Текущий API URL: <strong>{apiUrl}</strong></p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ErrorDisplay

