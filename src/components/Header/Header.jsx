import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartItemsCount } from '../../store/slices/cartSlice'
import styles from './Header.module.css'

function Header() {
  const cartItemsCount = useSelector(selectCartItemsCount)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <h1>🌿 Садовый Мир</h1>
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Главная
          </Link>
          <Link to="/catalog" className={styles.navLink}>
            Каталог
          </Link>
          <Link to="/cart" className={styles.cartLink}>
            Корзина
            {cartItemsCount > 0 && (
              <span className={styles.cartBadge}>{cartItemsCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header

