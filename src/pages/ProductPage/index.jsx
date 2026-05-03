import { Navigate, useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/mockData';
import { money } from '../../utils/format';
import styles from './style.module.css';

export function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.productDetail}>
        <div className={styles.photoPlaceholder}>[ФОТО]</div>
        <section className={styles.productInfo}>
          <h1>{product.fullTitle}</h1>
          <p>{product.description}</p>
          <div className={styles.productPrice}>{money(product.price)}</div>
          <button type="button" onClick={() => addItem(product.id)}>
            В корзину
          </button>
        </section>
      </div>
    </div>
  );
}
