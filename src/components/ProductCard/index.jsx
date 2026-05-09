import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { money } from '../../utils/format';
import styles from './style.module.css';

export function ProductCard({ product, compact = false }) {
  const dispatch = useDispatch();
  const isAvailable = product.availability !== 'UNAVAILABLE';

  return (
    <article className={`${styles.productCard} ${compact ? styles.compact : ''}`}>
      <Link className={styles.photoPlaceholder} to={`/products/${product.id}`}>
        [ФОТО]
      </Link>
      <Link to={`/products/${product.id}`}>
        <h3>{product.title}</h3>
      </Link>
      <strong>{money(product.price)}</strong>
      <button disabled={!isAvailable} type="button" onClick={() => dispatch(addToCart(product.id))}>
        {isAvailable ? 'В корзину' : 'Нет в наличии'}
      </button>
    </article>
  );
}
