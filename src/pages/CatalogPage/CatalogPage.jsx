import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../store/slices/productsSlice'
import { fetchCategories } from '../../store/slices/categoriesSlice'
import ProductList from '../../components/ProductList/ProductList'
import CategoryList from '../../components/CategoryList/CategoryList'
import styles from './CatalogPage.module.css'

function CatalogPage() {
  const { categoryId } = useParams()
  const dispatch = useDispatch()
  const { items: products, loading, error } = useSelector(
    (state) => state.products
  )
  const { items: categories } = useSelector((state) => state.categories)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchProducts(categoryId))
  }, [dispatch, categoryId])

  const currentCategory = categories.find((cat) => cat.id === Number(categoryId))

  return (
    <div className={styles.catalogPage}>
      <h1 className={styles.pageTitle}>
        {currentCategory ? currentCategory.name : 'Каталог товаров'}
      </h1>

      <CategoryList categories={categories} />

      <ProductList products={products} loading={loading} error={error} />
    </div>
  )
}

export default CatalogPage

