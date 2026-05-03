import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, createOrder } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', delivery: 'pickup' });

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const submitOrder = (event) => {
    event.preventDefault();
    createOrder(form);
    navigate('/confirmation');
  };

  return (
    <div className="page form-page">
      <h1>Оформление заказа</h1>
      <form onSubmit={submitOrder}>
        <section className="form-box">
          <h2>Контактная информация</h2>
          <label>
            ФИО
            <input
              required
              placeholder="Введите ФИО"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </label>
          <label>
            Телефон
            <input
              required
              placeholder="+7 (___) ___-__-__"
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
            />
          </label>
          <label>
            Адрес
            <textarea
              required
              placeholder="Введите адрес доставки"
              value={form.address}
              onChange={(event) => setForm({ ...form, address: event.target.value })}
            />
          </label>
        </section>

        <section className="form-box">
          <h2>Способ получения</h2>
          <label className="radio-line">
            <input
              checked={form.delivery === 'pickup'}
              name="delivery"
              onChange={() => setForm({ ...form, delivery: 'pickup' })}
              type="radio"
            />
            Самовывоз
          </label>
          <label className="radio-line">
            <input
              checked={form.delivery === 'courier'}
              name="delivery"
              onChange={() => setForm({ ...form, delivery: 'courier' })}
              type="radio"
            />
            Курьерская доставка
          </label>
        </section>

        <button className="wide-button" type="submit">
          Оформить заказ
        </button>
      </form>
    </div>
  );
}
