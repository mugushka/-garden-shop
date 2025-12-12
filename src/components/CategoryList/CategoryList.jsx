import { Link } from 'react-router-dom'
import styles from './CategoryList.module.css'

function CategoryList({ categories, loading, error }) {
  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Загрузка категорий...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>Ошибка: {error}</p>
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <div className={styles.list}>
      <Link to="/catalog" className={styles.categoryItem}>
        Все товары
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          to={`/catalog/${category.id}`}
          className={styles.categoryItem}
        >
          {category.name}
        </Link>
      ))}
    </div>
  )
}

export default CategoryList

