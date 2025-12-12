import { useState } from 'react'
import styles from './ProductImage.module.css'

function ProductImage({ src, alt, className }) {
  const [imageError, setImageError] = useState(false)

  const handleError = () => {
    setImageError(true)
    // Отладочная информация
    if (import.meta.env.DEV) {
      console.log('Ошибка загрузки изображения:', src)
    }
  }

  if (imageError || !src) {
    return (
      <div className={`${styles.placeholder} ${className || ''}`}>
        <div className={styles.placeholderIcon}>🌿</div>
        <div className={styles.placeholderText}>{alt || 'Товар'}</div>
        {import.meta.env.DEV && (
          <div style={{ fontSize: '0.7rem', marginTop: '0.5rem', color: '#999' }}>
            {src}
          </div>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      onLoad={() => {
        if (import.meta.env.DEV) {
          console.log('Изображение загружено:', src)
        }
      }}
    />
  )
}

export default ProductImage

