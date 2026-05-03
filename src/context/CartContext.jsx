import { createContext, useContext, useMemo, useState } from 'react';
import { products } from '../data/mockData';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([
    { id: 'lamp-8', quantity: 3 },
    { id: 'lamp-5', quantity: 1 },
    { id: 'lamp-1', quantity: 2 },
  ]);
  const [lastOrder, setLastOrder] = useState(null);

  const cartItems = useMemo(
    () =>
      items
        .map((item) => ({
          ...products.find((product) => product.id === item.id),
          quantity: item.quantity,
        }))
        .filter(Boolean),
    [items],
  );

  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const addItem = (id) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...current, { id, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, quantity) } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const createOrder = (customer) => {
    const order = {
      id: '12345',
      customer,
      total,
      items: cartItems,
      status: 'В обработке',
      payment: 'Ожидает оплаты',
      delivery: customer.delivery === 'pickup' ? 'Самовывоз' : 'Курьерская доставка',
    };
    setLastOrder(order);
    setItems([]);
    return order;
  };

  return (
    <CartContext.Provider value={{ addItem, cartItems, count, createOrder, lastOrder, total, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
