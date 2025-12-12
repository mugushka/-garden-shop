import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../store/slices/productsSlice'
import { fetchCategories } from '../../store/slices/categoriesSlice'
import ProductList from '../../components/ProductList/ProductList'
import CategoryList from '../../components/CategoryList/CategoryList'
import styles from './HomePage.module.css'

function HomePage() {
  const dispatch = useDispatch()
  const { items: products, loading, error } = useSelector(
    (state) => state.products
  )
  const { items: categories } = useSelector((state) => state.categories)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchCategories())
  }, [dispatch])

  const featuredProducts = products.slice(0, 8)

  return (
    <div className={styles.homePage}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Добро пожаловать в Садовый Мир</h1>
        <p className={styles.heroSubtitle}>
          Всё необходимое для вашего сада в одном месте
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Категории</h2>
        <CategoryList categories={categories} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Популярные товары</h2>
        <ProductList products={featuredProducts} loading={loading} error={error} />
      </section>
    </div>
  )
}

export default HomePage

