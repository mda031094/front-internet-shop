import { Link } from 'react-router-dom';
import { EmptyState } from '../../components/EmptyState';
import { useCart } from '../../context/CartContext';
import { money } from '../../utils/format';

export function CartPage() {
  const { cartItems, total, updateQuantity } = useCart();

  return (
    <div className="page narrow-page cart-page">
      <h1>Корзина</h1>
      {cartItems.length === 0 ? (
        <EmptyState text="Корзина пуста" to="/catalog" />
      ) : (
        <>
          <div className="cart-table">
            <div className="cart-head">
              <strong>Название</strong>
              <strong>Цена</strong>
              <strong>Количество</strong>
              <strong>Сумма</strong>
            </div>
            {cartItems.map((item) => (
              <div className="cart-row" key={item.id}>
                <span>{item.fullTitle}</span>
                <span>{money(item.price)}</span>
                <span className="quantity-control">
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    -
                  </button>
                  <b>{item.quantity}</b>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </span>
                <strong>{money(item.price * item.quantity)}</strong>
              </div>
            ))}
          </div>

          <div className="total-box">
            <span>Общая сумма:</span>
            <strong>{money(total)}</strong>
          </div>

          <Link className="wide-button" to="/checkout">
            Оформить заказ
          </Link>
        </>
      )}
    </div>
  );
}
