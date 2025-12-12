import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
  clearCart,
} from '../../store/slices/cartSlice'
import ProductImage from '../../components/ProductImage/ProductImage'
import styles from './CartPage.module.css'

function CartPage() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const { register, handleSubmit, watch } = useForm()

  const handleQuantityChange = (productId, newQuantity) => {
    dispatch(updateQuantity({ id: productId, quantity: Number(newQuantity) }))
  }

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const handleClearCart = () => {
    if (window.confirm('Очистить корзину?')) {
      dispatch(clearCart())
    }
  }

  const onSubmit = (data) => {
    alert('Заказ оформлен! Спасибо за покупку!')
    dispatch(clearCart())
  }

  if (cartItems.length === 0) {
    return (
      <div className={styles.cartPage}>
        <h1 className={styles.pageTitle}>Корзина</h1>
        <div className={styles.empty}>
          <p>Ваша корзина пуста</p>
          <Link to="/catalog" className={styles.continueShopping}>
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.cartPage}>
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Корзина</h1>
        <button onClick={handleClearCart} className={styles.clearButton}>
          Очистить корзину
        </button>
      </div>

      <div className={styles.cartContainer}>
        <div className={styles.itemsSection}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <Link to={`/product/${item.id}`} className={styles.itemImage}>
                <ProductImage
                  src={item.image}
                  alt={item.name}
                />
              </Link>

              <div className={styles.itemInfo}>
                <Link to={`/product/${item.id}`} className={styles.itemName}>
                  {item.name}
                </Link>
                <p className={styles.itemPrice}>{item.price} ₽</p>
              </div>

              <div className={styles.itemControls}>
                <div className={styles.quantityControl}>
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity - 1)
                    }
                    className={styles.quantityButton}
                  >
                    -
                  </button>
                  <span className={styles.quantity}>{item.quantity}</span>
                  <button
                    onClick={() =>
                      handleQuantityChange(item.id, item.quantity + 1)
                    }
                    className={styles.quantityButton}
                  >
                    +
                  </button>
                </div>

                <p className={styles.itemTotal}>
                  {item.price * item.quantity} ₽
                </p>

                <button
                  onClick={() => handleRemove(item.id)}
                  className={styles.removeButton}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.summarySection}>
          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Итого</h2>
            <div className={styles.summaryRow}>
              <span>Товаров: {cartItems.length}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Сумма:</span>
              <span className={styles.total}>{total} ₽</span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className={styles.orderForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Имя:</label>
                <input
                  id="name"
                  type="text"
                  {...register('name', { required: true })}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">Телефон:</label>
                <input
                  id="phone"
                  type="tel"
                  {...register('phone', { required: true })}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="address">Адрес:</label>
                <textarea
                  id="address"
                  {...register('address', { required: true })}
                  className={styles.textarea}
                  rows="3"
                />
              </div>

              <button type="submit" className={styles.orderButton}>
                Оформить заказ
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage

