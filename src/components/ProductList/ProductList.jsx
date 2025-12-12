import ProductCard from '../ProductCard/ProductCard'
import styles from './ProductList.module.css'

function ProductList({ products, loading, error }) {
  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Загрузка товаров...</p>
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

  if (!products || products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Товары не найдены</p>
      </div>
    )
  }

  return (
    <div className={styles.list}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductList

