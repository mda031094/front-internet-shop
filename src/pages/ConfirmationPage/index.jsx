import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './style.module.css';

export function ConfirmationPage() {
  const { lastOrder } = useCart();

  return (
    <div className={styles.page}>
      <h1>Заказ оформлен</h1>
      <section className={styles.formBox}>
        <h2>Спасибо за заказ!</h2>
        <p>Номер заказа: #{lastOrder?.id || '12345'}</p>
        <p>Статус заказа: {lastOrder?.status || 'В обработке'}</p>
        <Link className={`${styles.wideButton} ${styles.inlineButton}`} to="/tracking">
          Отследить заказ
        </Link>
      </section>
    </div>
  );
}
