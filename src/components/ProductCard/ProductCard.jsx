import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import ProductImage from '../ProductImage/ProductImage'
import styles from './ProductCard.module.css'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart({ ...product, quantity: 1 }))
    // Показываем уведомление
    const button = e.target
    const originalText = button.textContent
    button.textContent = '✓ Добавлено'
    button.style.backgroundColor = 'var(--secondary-color)'
    setTimeout(() => {
      button.textContent = originalText
      button.style.backgroundColor = ''
    }, 1500)
  }

  return (
    <div className={styles.cardWrapper}>
      <Link to={`/product/${product.id}`} className={styles.card}>
        <div className={styles.imageContainer}>
          <ProductImage
            src={product.image}
            alt={product.name}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{product.name}</h3>
          <p className={styles.price}>{product.price} ₽</p>
        </div>
      </Link>
      <button
        onClick={handleAddToCart}
        className={styles.addButton}
        type="button"
      >
        В корзину
      </button>
    </div>
  )
}

export default ProductCard

