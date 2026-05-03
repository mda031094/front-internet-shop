import React, { createContext, useContext, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom';
import './styles.css';

const products = Array.from({ length: 12 }, (_, index) => ({
  id: `lamp-${index + 1}`,
  title: `Лампа ${index + 1}`,
  fullTitle: `Лампа LED ${index + 1}`,
  category: index % 3 === 0 ? 'Лампы накаливания' : index % 3 === 1 ? 'LED лампы' : 'Люминесцентные',
  price: 500 + index * 100,
  description:
    'Световое решение для дома с нейтральным дизайном, стабильной яркостью и удобной установкой.',
}));

const recommendedIds = ['lamp-1', 'lamp-2', 'lamp-3', 'lamp-4'];

const articles = [
  {
    id: 'choose-led',
    title: 'Как выбрать LED лампу для дома',
    excerpt: 'Полное руководство по выбору энергоэффективных светодиодных ламп для жилых помещений.',
    content:
      'При выборе LED лампы важно учитывать мощность, световой поток, температуру света и тип цоколя. Для спальни чаще выбирают теплый свет, для рабочего места нейтральный, а для технических зон более яркое освещение.',
  },
  {
    id: 'led-benefits',
    title: 'Преимущества светодиодного освещения',
    excerpt: 'Узнайте о всех преимуществах перехода на LED технологии в освещении.',
    content:
      'Светодиодные лампы потребляют меньше энергии, служат дольше и почти не нагреваются. Это делает их удобным решением для квартиры, частного дома и рабочих помещений.',
  },
  {
    id: 'lamp-sockets',
    title: 'Типы цоколей ламп: полный обзор',
    excerpt: 'Разбираемся в многообразии цоколей и их применении в различных светильниках.',
    content:
      'Самые популярные цоколи для бытовых светильников: E27, E14, GU10 и G9. Перед покупкой лучше проверить маркировку старой лампы или инструкцию к светильнику.',
  },
  {
    id: 'light-temperature',
    title: 'Цветовая температура света',
    excerpt: 'Как влияет температура света на восприятие интерьера и самочувствие.',
    content:
      'Теплый свет помогает расслабиться, нейтральный подходит для повседневных задач, а холодный лучше использовать там, где нужна высокая концентрация.',
  },
];

const money = (value) => `${value.toLocaleString('ru-RU')} ₽`;

const CartContext = createContext(null);

function CartProvider({ children }) {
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

const useCart = () => useContext(CartContext);

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <SiteFrame />
      </CartProvider>
    </BrowserRouter>
  );
}

function SiteFrame() {
  const { count } = useCart();

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="logo" to="/">
          ЛОГО
        </Link>
        <nav className="site-nav">
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/articles">Статьи</NavLink>
          <NavLink to="/cart">Корзина{count ? ` (${count})` : ''}</NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage title="Каталог" />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:id" element={<ArticlePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">ПОДВАЛ САЙТА</footer>
    </div>
  );
}

function HomePage() {
  const recommended = products.filter((product) => recommendedIds.includes(product.id));

  return (
    <div className="page home-page">
      <section className="hero-box">
        <h1>ГЛАВНАЯ СТРАНИЦА</h1>
        <p>Интернет-магазин световых решений</p>
      </section>

      <section className="section-block">
        <h2>Рекомендуемые товары</h2>
        <div className="recommended-grid">
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2>Каталог товаров</h2>
        <CatalogLayout />
      </section>
    </div>
  );
}

function CatalogPage({ title }) {
  return (
    <div className="page catalog-page">
      <h1>{title}</h1>
      <CatalogLayout />
    </div>
  );
}

function CatalogLayout() {
  return (
    <div className="catalog-layout">
      <aside className="filters-panel">
        <h3>Фильтры</h3>
        <div className="filter-divider" />
        <strong>Категория</strong>
        {['Лампы накаливания', 'LED лампы', 'Люминесцентные'].map((category) => (
          <label key={category} className="check-row">
            <input type="checkbox" /> {category}
          </label>
        ))}
        <strong>Цена</strong>
        <input placeholder="От" />
        <input placeholder="До" />
      </aside>
      <div className="catalog-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ product, compact = false }) {
  const { addItem } = useCart();

  return (
    <article className={`product-card ${compact ? 'compact' : ''}`}>
      <Link className="photo-placeholder" to={`/products/${product.id}`}>
        [ФОТО]
      </Link>
      <Link to={`/products/${product.id}`}>
        <h3>{product.title}</h3>
      </Link>
      <strong>{money(product.price)}</strong>
      <button type="button" onClick={() => addItem(product.id)}>
        В корзину
      </button>
    </article>
  );
}

function ProductPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return <Navigate to="/catalog" replace />;
  }

  return (
    <div className="page product-page">
      <div className="product-detail">
        <div className="photo-placeholder big">[ФОТО]</div>
        <section className="product-info">
          <h1>{product.fullTitle}</h1>
          <p>{product.description}</p>
          <div className="product-price">{money(product.price)}</div>
          <button type="button" onClick={() => addItem(product.id)}>
            В корзину
          </button>
        </section>
      </div>
    </div>
  );
}

function CartPage() {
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

function CheckoutPage() {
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

function ConfirmationPage() {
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

function TrackingPage() {
  const { lastOrder } = useCart();
  const [orderNumber, setOrderNumber] = useState(lastOrder?.id || '12345');
  const order = {
    id: orderNumber || '12345',
    status: lastOrder?.status || 'В обработке',
    payment: lastOrder?.payment || 'Ожидает оплаты',
    delivery: lastOrder?.delivery || 'Самовывоз',
  };

  return (
    <div className="page tracking-page">
      <h1>Отслеживание заказа</h1>
      <section className="track-search">
        <h2>Введите номер заказа</h2>
        <div>
          <input value={orderNumber} onChange={(event) => setOrderNumber(event.target.value)} placeholder="12345" />
          <button type="button">Проверить статус</button>
        </div>
      </section>

      <section className="order-info">
        <h2>Информация о заказе #{order.id || '12345'}</h2>
        <div className="filter-divider" />
        <StatusRow label="Статус заказа:" value={order.status} />
        <StatusRow label="Статус оплаты:" value={order.payment} />
        <StatusRow label="Способ получения:" value={order.delivery} />
      </section>
    </div>
  );
}

function StatusRow({ label, value }) {
  return (
    <div className="status-row">
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

function ArticlesPage() {
  return (
    <div className="page articles-page">
      <h1>Статьи</h1>
      <div className="articles-list">
        {articles.map((article) => (
          <article className="article-card" key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.excerpt}</p>
            <div className="filter-divider" />
            <Link to={`/articles/${article.id}`}>Читать далее →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}

function ArticlePage() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <article className="page article-page">
      <Link to="/articles">← Все статьи</Link>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div className="filter-divider" />
      <p>{article.content}</p>
    </article>
  );
}

function EmptyState({ text, to }) {
  return (
    <div className="empty-state">
      <h2>{text}</h2>
      <Link className="wide-button inline-button" to={to}>
        Перейти в каталог
      </Link>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
