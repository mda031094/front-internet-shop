import { useState } from 'react';
import { StatusRow } from '../../components/StatusRow';
import { useCart } from '../../context/CartContext';
import styles from './style.module.css';

export function TrackingPage() {
  const { lastOrder } = useCart();
  const [orderNumber, setOrderNumber] = useState(lastOrder?.id || '12345');
  const order = {
    id: orderNumber || '12345',
    status: lastOrder?.status || 'В обработке',
    payment: lastOrder?.payment || 'Ожидает оплаты',
    delivery: lastOrder?.delivery || 'Самовывоз',
  };

  return (
    <div className={styles.page}>
      <h1>Отслеживание заказа</h1>
      <section className={styles.trackSearch}>
        <h2>Введите номер заказа</h2>
        <div>
          <input value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} placeholder="12345" />
          <button type="button">Проверить статус</button>
        </div>
      </section>

      <section className={styles.orderInfo}>
        <h2>Информация о заказе #{order.id || '12345'}</h2>
        <div className={styles.filterDivider} />
        <StatusRow label="Статус заказа:" value={order.status} />
        <StatusRow label="Статус оплаты:" value={order.payment} />
        <StatusRow label="Способ получения:" value={order.delivery} />
      </section>
    </div>
  );
}
