import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { EmptyState } from '../../components/EmptyState';
import { updateQuantity } from '../../store/cartSlice';
import { selectCartItems, selectCartTotal } from '../../store/selectors';
import { money } from '../../utils/format';
import styles from './style.module.css';

export function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <div className={styles.page}>
      <h1>Корзина</h1>
      {cartItems.length === 0 ? (
        <EmptyState text="Корзина пуста" to="/catalog" />
      ) : (
        <>
          <div className={styles.cartTable}>
            <div className={styles.cartHead}>
              <strong>Название</strong>
              <strong>Цена</strong>
              <strong>Количество</strong>
              <strong>Сумма</strong>
            </div>
            {cartItems.map((item) => (
              <div className={styles.cartRow} key={item.id}>
                <span>{item.fullTitle}</span>
                <span>{money(item.price)}</span>
                <span className={styles.quantityControl}>
                  <button type="button" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>
                    -
                  </button>
                  <b>{item.quantity}</b>
                  <button type="button" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>
                    +
                  </button>
                </span>
                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div className={styles.totalBox}>
            <span>Общая сумма:</span>
            <strong>{money(total)}</strong>
          </div>

          <Link className={styles.wideButton} to="/checkout">
            Оформить заказ
          </Link>
        </>
      )}
    </div>
  );
}
