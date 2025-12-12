import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { fetchProductById, clearCurrentProduct } from '../../store/slices/productsSlice'
import { addToCart } from '../../store/slices/cartSlice'
import ProductImage from '../../components/ProductImage/ProductImage'
import styles from './ProductPage.module.css'

function ProductPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { currentProduct, loading, error } = useSelector(
    (state) => state.products
  )
  const { register, handleSubmit, watch } = useForm({
    defaultValues: { quantity: 1 },
  })

  const quantity = watch('quantity')

  useEffect(() => {
    dispatch(fetchProductById(productId))
    return () => {
      dispatch(clearCurrentProduct())
    }
  }, [dispatch, productId])

  const onSubmit = (data) => {
    if (currentProduct) {
      dispatch(
        addToCart({
          ...currentProduct,
          quantity: Number(data.quantity),
        })
      )
      alert(`Товар "${currentProduct.name}" добавлен в корзину!`)
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Загрузка товара...</p>
      </div>
    )
  }

  if (error || !currentProduct) {
    return (
      <div className={styles.error}>
        <p>Товар не найден</p>
        <button onClick={() => navigate('/catalog')} className={styles.backButton}>
          Вернуться в каталог
        </button>
      </div>
    )
  }

  return (
    <div className={styles.productPage}>
      <button onClick={() => navigate(-1)} className={styles.backButton}>
        ← Назад
      </button>

      <div className={styles.productContainer}>
        <div className={styles.imageSection}>
          <ProductImage
            src={currentProduct.image}
            alt={currentProduct.name}
            className={styles.productImage}
          />
        </div>

        <div className={styles.infoSection}>
          <h1 className={styles.productTitle}>{currentProduct.name}</h1>
          <p className={styles.productPrice}>{currentProduct.price} ₽</p>
          {currentProduct.description && (
            <div className={styles.description}>
              <h3>Описание</h3>
              <p>{currentProduct.description}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <div className={styles.quantityGroup}>
              <label htmlFor="quantity">Количество:</label>
              <input
                id="quantity"
                type="number"
                min="1"
                {...register('quantity', { required: true, min: 1 })}
                className={styles.quantityInput}
              />
            </div>

            <button type="submit" className={styles.addToCartButton}>
              Добавить в корзину
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProductPage

