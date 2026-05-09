import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatusRow } from '../../components/StatusRow';
import { trackOrder } from '../../store/ordersSlice';
import styles from './style.module.css';

export function TrackingPage() {
  const dispatch = useDispatch();
  const lastOrder = useSelector((state) => state.orders.lastOrder);
  const tracking = useSelector((state) => state.orders.tracking);
  const trackingError = useSelector((state) => state.orders.trackingError);
  const trackingStatus = useSelector((state) => state.orders.trackingStatus);
  const [orderNumber, setOrderNumber] = useState(lastOrder?.orderNumber || '');
  const order = tracking || lastOrder;

  const checkOrder = () => {
    if (orderNumber.trim()) {
      dispatch(trackOrder(orderNumber.trim()));
    }
  };

  return (
    <div className={styles.page}>
      <h1>Отслеживание заказа</h1>
      <section className={styles.trackSearch}>
        <h2>Введите номер заказа</h2>
        <div>
          <input value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} placeholder="LB-20260509-0001" />
          <button type="button" onClick={checkOrder}>
            {trackingStatus === 'loading' ? 'Проверяем...' : 'Проверить статус'}
          </button>
        </div>
      </section>

      <section className={styles.orderInfo}>
        <h2>Информация о заказе #{order?.orderNumber || orderNumber || 'не выбран'}</h2>
        <div className={styles.filterDivider} />
        {trackingError && <p>{trackingError}</p>}
        <StatusRow label="Статус заказа:" value={order?.orderStatus || 'Введите номер заказа'} />
        <StatusRow label="Статус оплаты:" value={order?.paymentStatus || '-'} />
        <StatusRow label="Способ получения:" value={order?.deliveryMethod || '-'} />
      </section>
    </div>
  );
}
