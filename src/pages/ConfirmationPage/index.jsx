import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './style.module.css';

export function ConfirmationPage() {
  const lastOrder = useSelector((state) => state.orders.lastOrder);

  return (
    <div className={styles.page}>
      <h1>Заказ оформлен</h1>
      <section className={styles.formBox}>
        <h2>Спасибо за заказ!</h2>
        <p>Номер заказа: #{lastOrder?.orderNumber || 'пока не создан'}</p>
        <p>Статус заказа: {lastOrder?.orderStatus || 'NEW'}</p>
        <Link className={`${styles.wideButton} ${styles.inlineButton}`} to="/tracking">
          Отследить заказ
        </Link>
      </section>
    </div>
  );
}
