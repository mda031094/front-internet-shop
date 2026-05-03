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
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Truck,
} from 'lucide-react';
import './styles.css';

const products = [
  {
    id: 'linen-armchair',
    title: 'Кресло Linen',
    category: 'Мебель',
    price: 34990,
    oldPrice: 41990,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
    color: 'Песочный',
    description:
      'Мягкое кресло для гостиной с плотной льняной обивкой, глубоким сиденьем и устойчивым деревянным основанием.',
    specs: ['Каркас из массива бука', 'Съемная подушка', 'Гарантия 18 месяцев'],
  },
  {
    id: 'oak-coffee-table',
    title: 'Журнальный стол Oak',
    category: 'Мебель',
    price: 18990,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80',
    color: 'Дуб',
    description:
      'Лаконичный стол с натуральным шпоном, открытой полкой и округленными углами для безопасного повседневного использования.',
    specs: ['Шпон дуба', 'Нагрузка до 35 кг', 'Простая сборка за 15 минут'],
  },
  {
    id: 'ceramic-lamp',
    title: 'Лампа Ceramic',
    category: 'Свет',
    price: 7990,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    color: 'Молочный',
    description:
      'Настольная лампа с керамическим основанием и теплым рассеянным светом для спальни, кабинета или зоны чтения.',
    specs: ['Цоколь E27', 'Текстильный абажур', 'Кабель 1.8 м'],
  },
  {
    id: 'wool-plaid',
    title: 'Плед Wool',
    category: 'Текстиль',
    price: 5990,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
    color: 'Шалфей',
    description:
      'Теплый плед из смесовой шерсти с мягкой фактурой, который легко вписывается в спокойный интерьер.',
    specs: ['140 x 200 см', '70% шерсть', 'Деликатная стирка'],
  },
  {
    id: 'stone-dinnerware',
    title: 'Набор посуды Stone',
    category: 'Кухня',
    price: 12990,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
    color: 'Графит',
    description:
      'Керамический набор на четыре персоны с матовой глазурью и ручной отделкой края каждой тарелки.',
    specs: ['12 предметов', 'Можно мыть в ПММ', 'Подходит для СВЧ'],
  },
  {
    id: 'glass-vase',
    title: 'Ваза Glass',
    category: 'Декор',
    price: 4590,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=80',
    color: 'Прозрачный',
    description:
      'Высокая стеклянная ваза для сухоцветов и свежих букетов, созданная для акцента на столе или консоли.',
    specs: ['Высота 32 см', 'Выдувное стекло', 'Устойчивая база'],
  },
];

const articles = [
  {
    id: 'quiet-living-room',
    title: 'Как собрать спокойную гостиную',
    date: '18 апреля 2026',
    image:
      'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Разбираем пропорции, свет и текстиль, которые помогают комнате выглядеть цельно.',
    content:
      'Начните с крупной мебели и свободных проходов. Затем добавьте несколько повторяющихся материалов: дерево, текстиль и один выразительный акцент. Спокойный интерьер строится не на пустоте, а на понятном ритме предметов.',
  },
  {
    id: 'table-setting',
    title: 'Сервировка без лишней торжественности',
    date: '25 апреля 2026',
    image:
      'https://images.unsplash.com/photo-1512914890251-2f96a9b0bbe2?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Простые сочетания посуды, приборов и фактур для ежедневных ужинов.',
    content:
      'Выберите базовую керамику, нейтральные салфетки и один контрастный элемент: стекло, ветку зелени или фактурную подставку. Такая сервировка не требует особого повода и быстро собирается вечером.',
  },
  {
    id: 'light-zones',
    title: 'Три сценария света для квартиры',
    date: '30 апреля 2026',
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    excerpt: 'Почему верхнего света мало и как настольные лампы меняют настроение дома.',
    content:
      'Соберите общий, рабочий и вечерний сценарии. Для вечернего света подходят лампы с теплой температурой и закрытым источником, чтобы глаза отдыхали, а пространство оставалось объемным.',
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);

const CartContext = createContext(null);

function CartProvider({ children }) {
  const [items, setItems] = useState([{ id: 'linen-armchair', quantity: 1 }]);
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
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(quantity, 0) } : item))
        .filter((item) => item.quantity > 0),
    );
  };
  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
  const placeOrder = (customer) => {
    const order = {
      id: `NH-${Math.floor(100000 + Math.random() * 900000)}`,
      customer,
      items: cartItems,
      total,
      createdAt: new Date().toLocaleDateString('ru-RU'),
    };
    setLastOrder(order);
    setItems([]);
    return order;
  };

  return (
    <CartContext.Provider value={{ addItem, cartItems, count, lastOrder, placeOrder, removeItem, total, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

const useCart = () => useContext(CartContext);

function Layout() {
  const { count } = useCart();

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Nordic Home">
          <span className="brand-mark">N</span>
          <span>Nordic Home</span>
        </Link>
        <nav className="main-nav" aria-label="Основная навигация">
          <NavLink to="/">Каталог</NavLink>
          <NavLink to="/articles">Статьи</NavLink>
          <NavLink to="/tracking">Отследить</NavLink>
        </nav>
        <Link to="/cart" className="cart-link" aria-label="Корзина">
          <ShoppingBag size={20} />
          <span>{count}</span>
        </Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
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
      <footer className="site-footer">
        <span>Nordic Home</span>
        <span>Доставка по России, оплата картой и при получении</span>
      </footer>
    </>
  );
}

function CatalogPage() {
  const { addItem } = useCart();
  const categories = ['Все', ...new Set(products.map((product) => product.category))];
  const [activeCategory, setActiveCategory] = useState('Все');
  const [query, setQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const categoryMatch = activeCategory === 'Все' || product.category === activeCategory;
    const queryMatch = product.title.toLowerCase().includes(query.toLowerCase());
    return categoryMatch && queryMatch;
  });

  return (
    <section className="page catalog-page">
      <div className="catalog-hero">
        <div className="hero-copy">
          <p className="eyebrow">Новая коллекция</p>
          <h1>Предметы для спокойного и собранного дома</h1>
          <p>Мебель, свет, текстиль и декор в единой витрине с быстрым переходом к покупке.</p>
          <Link to="/products/linen-armchair" className="primary-button">
            Смотреть товар <ArrowRight size={18} />
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80"
          alt="Гостиная с креслом, столом и мягким светом"
        />
      </div>

      <div className="catalog-toolbar">
        <label className="search-field">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по каталогу" />
        </label>
        <div className="category-tabs" aria-label="Категории">
          <SlidersHorizontal size={18} />
          {categories.map((category) => (
            <button
              className={category === activeCategory ? 'active' : ''}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <Link to={`/products/${product.id}`} className="product-image">
              <img src={product.image} alt={product.title} />
            </Link>
            <div className="product-card-body">
              <span>{product.category}</span>
              <Link to={`/products/${product.id}`}>
                <h2>{product.title}</h2>
              </Link>
              <p>{product.color}</p>
              <div className="card-bottom">
                <strong>{formatPrice(product.price)}</strong>
                <button type="button" onClick={() => addItem(product.id)} aria-label={`Добавить ${product.title}`}>
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="page product-page">
      <button className="ghost-button" type="button" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Назад
      </button>
      <div className="product-detail">
        <div className="detail-gallery">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="lead">{product.description}</p>
          <div className="price-row">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <span>{formatPrice(product.oldPrice)}</span>}
          </div>
          <div className="detail-meta">
            <span>Рейтинг {product.rating}</span>
            <span>Цвет: {product.color}</span>
          </div>
          <ul className="spec-list">
            {product.specs.map((spec) => (
              <li key={spec}>
                <Check size={18} /> {spec}
              </li>
            ))}
          </ul>
          <div className="detail-actions">
            <button className="primary-button" type="button" onClick={() => addItem(product.id)}>
              <ShoppingBag size={18} /> В корзину
            </button>
            <button className="icon-button" type="button" aria-label="Добавить в избранное">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CartPage() {
  const { cartItems, removeItem, total, updateQuantity } = useCart();

  return (
    <section className="page split-page">
      <div>
        <h1>Корзина</h1>
        {cartItems.length === 0 ? (
          <EmptyState title="Корзина пуста" actionText="Вернуться в каталог" to="/" />
        ) : (
          <div className="cart-list">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.category}</p>
                  <strong>{formatPrice(item.price)}</strong>
                </div>
                <div className="quantity-control" aria-label="Количество">
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={16} />
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={16} />
                  </button>
                </div>
                <button className="icon-button" type="button" onClick={() => removeItem(item.id)} aria-label="Удалить">
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
      <OrderSummary total={total} disabled={cartItems.length === 0} />
    </section>
  );
}

function OrderSummary({ total, disabled }) {
  const delivery = total > 30000 || total === 0 ? 0 : 690;

  return (
    <aside className="summary-panel">
      <h2>Итого</h2>
      <div>
        <span>Товары</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <div>
        <span>Доставка</span>
        <strong>{delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</strong>
      </div>
      <div className="summary-total">
        <span>К оплате</span>
        <strong>{formatPrice(total + delivery)}</strong>
      </div>
      <Link className={`primary-button ${disabled ? 'disabled' : ''}`} to="/checkout">
        Оформить заказ <ArrowRight size={18} />
      </Link>
    </aside>
  );
}

function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, placeOrder, total } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'card' });

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    placeOrder(form);
    navigate('/confirmation');
  };

  return (
    <section className="page split-page">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h1>Оформление заказа</h1>
        <label>
          Имя
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
        </label>
        <label>
          Телефон
          <input required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} />
        </label>
        <label>
          Адрес доставки
          <textarea
            required
            value={form.address}
            onChange={(event) => setForm({ ...form, address: event.target.value })}
          />
        </label>
        <div className="payment-grid">
          <label className={form.payment === 'card' ? 'selected' : ''}>
            <input
              checked={form.payment === 'card'}
              name="payment"
              onChange={() => setForm({ ...form, payment: 'card' })}
              type="radio"
            />
            <CreditCard size={20} /> Картой онлайн
          </label>
          <label className={form.payment === 'cash' ? 'selected' : ''}>
            <input
              checked={form.payment === 'cash'}
              name="payment"
              onChange={() => setForm({ ...form, payment: 'cash' })}
              type="radio"
            />
            <PackageCheck size={20} /> При получении
          </label>
        </div>
        <button className="primary-button" type="submit">
          Подтвердить заказ <Check size={18} />
        </button>
      </form>
      <aside className="summary-panel">
        <h2>Ваш заказ</h2>
        {cartItems.map((item) => (
          <div key={item.id}>
            <span>
              {item.title} x {item.quantity}
            </span>
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </div>
        ))}
        <div className="summary-total">
          <span>Итого</span>
          <strong>{formatPrice(total)}</strong>
        </div>
      </aside>
    </section>
  );
}

function ConfirmationPage() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return (
      <section className="page">
        <EmptyState title="Заказ пока не оформлен" actionText="Перейти в каталог" to="/" />
      </section>
    );
  }

  return (
    <section className="page confirmation-page">
      <div className="status-circle">
        <Check size={42} />
      </div>
      <p className="eyebrow">Заказ принят</p>
      <h1>Спасибо, {lastOrder.customer.name}</h1>
      <p className="lead">Номер заказа {lastOrder.id}. Мы отправили детали заказа и свяжемся перед доставкой.</p>
      <div className="confirmation-actions">
        <Link className="primary-button" to="/tracking">
          Отследить заказ <Truck size={18} />
        </Link>
        <Link className="ghost-link" to="/">
          В каталог
        </Link>
      </div>
    </section>
  );
}

function TrackingPage() {
  const { lastOrder } = useCart();
  const steps = ['Заказ принят', 'Комплектация', 'Передан в доставку', 'Доставлен'];

  return (
    <section className="page tracking-page">
      <div className="tracking-head">
        <div>
          <p className="eyebrow">Отслеживание</p>
          <h1>{lastOrder ? lastOrder.id : 'NH-482913'}</h1>
        </div>
        <Truck size={44} />
      </div>
      <div className="timeline">
        {steps.map((step, index) => (
          <div className={index < 2 ? 'done' : ''} key={step}>
            <span>{index + 1}</span>
            <strong>{step}</strong>
            <p>{index === 0 ? 'Подтверждено сегодня' : index === 1 ? 'Ожидает упаковки на складе' : 'Скоро обновится'}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ArticlesPage() {
  return (
    <section className="page">
      <div className="section-head">
        <p className="eyebrow">Журнал</p>
        <h1>Статьи о доме и предметах</h1>
      </div>
      <div className="article-grid">
        {articles.map((article) => (
          <Link className="article-card" key={article.id} to={`/articles/${article.id}`}>
            <img src={article.image} alt={article.title} />
            <div>
              <span>{article.date}</span>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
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
      <Link className="ghost-link" to="/articles">
        <ArrowLeft size={18} /> Все статьи
      </Link>
      <img src={article.image} alt={article.title} />
      <p className="eyebrow">{article.date}</p>
      <h1>{article.title}</h1>
      <p className="lead">{article.excerpt}</p>
      <p>{article.content}</p>
    </article>
  );
}

function EmptyState({ actionText, title, to }) {
  return (
    <div className="empty-state">
      <ShoppingBag size={44} />
      <h2>{title}</h2>
      <Link className="primary-button" to={to}>
        {actionText}
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout />
      </CartProvider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
