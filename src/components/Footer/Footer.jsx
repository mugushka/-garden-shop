import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>&copy; 2024 Садовый Мир. Все права защищены.</p>
        <p>Интернет магазин садовых принадлежностей</p>
        <a 
          href="https://github.com/mugushka/-garden-shop" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.githubLink}
        >
          <span className={styles.githubIcon}>🔗</span>
          Посмотреть на GitHub
        </a>
      </div>
    </footer>
  )
}

export default Footer

