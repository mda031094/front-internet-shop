import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useParams } from 'react-router-dom';
import { addToCart } from '../../store/cartSlice';
import { loadProductDetails } from '../../store/productsSlice';
import { selectProducts, selectProductsStatus } from '../../store/selectors';
import { money } from '../../utils/format';
import styles from './style.module.css';

export function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const product = products.find((item) => item.id === id);
  const isAvailable = product?.availability !== 'UNAVAILABLE';

  useEffect(() => {
    if (id) {
      dispatch(loadProductDetails(id));
    }
  }, [dispatch, id]);

  if (!product && status !== 'loading') {
    return <Navigate to="/catalog" replace />;
  }

  if (!product) {
    return <div className={styles.page}>Загружаем товар...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.productDetail}>
        <div className={styles.photoPlaceholder}>[ФОТО]</div>
        <section className={styles.productInfo}>
          <h1>{product.fullTitle}</h1>
          <p>{product.description}</p>
          <div className={styles.productPrice}>{money(product.price)}</div>
          <button disabled={!isAvailable} type="button" onClick={() => dispatch(addToCart(product.id))}>
            {isAvailable ? 'В корзину' : 'Нет в наличии'}
          </button>
        </section>
      </div>
    </div>
  );
}
