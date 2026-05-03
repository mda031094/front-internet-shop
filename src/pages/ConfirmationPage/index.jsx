import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function ConfirmationPage() {
  const { lastOrder } = useCart();

  return (
    <div className="page form-page confirmation-page">
      <h1>Заказ оформлен</h1>
      <section className="form-box">
        <h2>Спасибо за заказ!</h2>
        <p>Номер заказа: #{lastOrder?.id || '12345'}</p>
        <p>Статус заказа: {lastOrder?.status || 'В обработке'}</p>
        <Link className="wide-button inline-button" to="/tracking">
          Отследить заказ
        </Link>
      </section>
    </div>
  );
}
