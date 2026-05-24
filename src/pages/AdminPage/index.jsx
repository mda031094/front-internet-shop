import { useEffect, useMemo, useRef, useState } from 'react';
import {
  adminLogin,
  createAdminProduct,
  deleteAdminProduct,
  fetchAdminOrders,
  fetchAdminProducts,
  fetchCategories,
  updateAdminOrderStatus,
  updateAdminPaymentStatus,
  updateAdminProduct,
} from '../../api/shopApi';
import { money } from '../../utils/format';
import styles from './style.module.css';

const emptyProduct = {
  availability: 'AVAILABLE',
  categoryId: '',
  name: '',
  price: '',
};

const orderStatuses = ['NEW', 'PROCESSING', 'READY', 'COMPLETED', 'CANCELLED'];
const paymentStatuses = ['NOT_PAID', 'PAID'];

export function AdminPage() {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken') || '');
  const [credentials, setCredentials] = useState({ password: '', username: 'admin' });
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const productFormRef = useRef(null);

  const categoriesById = useMemo(
    () => Object.fromEntries(categories.map((category) => [category.id, category.name])),
    [categories],
  );

  const loadAdminData = async (adminToken = token) => {
    if (!adminToken) {
      return;
    }
    setError('');
    setStatus('loading');
    try {
      const [loadedCategories, loadedProducts, loadedOrders] = await Promise.all([
        fetchCategories(),
        fetchAdminProducts(adminToken),
        fetchAdminOrders(adminToken),
      ]);
      setCategories(loadedCategories);
      setProducts(loadedProducts);
      setOrders(loadedOrders);
      setStatus('ready');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('failed');
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [token]);

  const login = async (event) => {
    event.preventDefault();
    setError('');
    setStatus('loading');
    try {
      const response = await adminLogin(credentials);
      localStorage.setItem('adminToken', response.accessToken);
      setToken(response.accessToken);
      setCredentials({ ...credentials, password: '' });
      setStatus('ready');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken('');
    setProducts([]);
    setOrders([]);
    setProductForm(emptyProduct);
    setEditingId('');
  };

  const submitProduct = async (event) => {
    event.preventDefault();
    setError('');
    if (!productForm.categoryId && !categories[0]?.id) {
      setError('Сначала загрузите категории товаров');
      return;
    }
    const payload = {
      availability: productForm.availability,
      categoryId: productForm.categoryId || categories[0]?.id || '',
      name: productForm.name,
      price: Number(productForm.price),
    };
    try {
      if (editingId) {
        await updateAdminProduct(editingId, payload, token);
      } else {
        await createAdminProduct(payload, token);
      }
      setProductForm({ ...emptyProduct, categoryId: categories[0]?.id || '' });
      setEditingId('');
      await loadAdminData();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const startEdit = (product) => {
    setError('');
    setEditingId(product.id);
    setProductForm({
      availability: product.availability,
      categoryId: product.categoryId,
      name: product.name,
      price: String(product.price),
    });
    productFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const removeProduct = async (productId) => {
    setError('');
    try {
      await deleteAdminProduct(productId, token);
      await loadAdminData();
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const changeOrderStatus = async (orderId, orderStatus) => {
    setError('');
    try {
      const updated = await updateAdminOrderStatus(orderId, orderStatus, token);
      setOrders((current) => current.map((order) => (order.id === orderId ? updated : order)));
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const changePaymentStatus = async (orderId, paymentStatus) => {
    setError('');
    try {
      const updated = await updateAdminPaymentStatus(orderId, paymentStatus, token);
      setOrders((current) => current.map((order) => (order.id === orderId ? updated : order)));
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  if (!token) {
    return (
      <div className={styles.page}>
        <section className={styles.loginPanel}>
          <h1>Панель администратора</h1>
          <form onSubmit={login}>
            <label>
              Логин
              <input
                required
                value={credentials.username}
                onChange={(event) => setCredentials({ ...credentials, username: event.target.value })}
              />
            </label>
            <label>
              Пароль
              <input
                required
                type="password"
                value={credentials.password}
                onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
              />
            </label>
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit">{status === 'loading' ? 'Входим...' : 'Войти'}</button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Панель управления</h1>
          <p>Товары, заказы и статусы магазина</p>
        </div>
        <button type="button" onClick={logout}>
          Выйти
        </button>
      </header>

      <div className={styles.tabs}>
        <button className={activeTab === 'products' ? styles.activeTab : ''} type="button" onClick={() => setActiveTab('products')}>
          Товары
        </button>
        <button className={activeTab === 'orders' ? styles.activeTab : ''} type="button" onClick={() => setActiveTab('orders')}>
          Заказы
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}
      {status === 'loading' && <p>Загрузка данных...</p>}

      {activeTab === 'products' ? (
        <section className={styles.section}>
          <form className={`${styles.productForm} ${editingId ? styles.editingForm : ''}`} onSubmit={submitProduct} ref={productFormRef}>
            <h2>{editingId ? 'Редактирование товара' : 'Новый товар'}</h2>
            <label>
              Название
              <input
                required
                value={productForm.name}
                onChange={(event) => setProductForm({ ...productForm, name: event.target.value })}
              />
            </label>
            <label>
              Категория
              <select
                required
                value={productForm.categoryId || categories[0]?.id || ''}
                onChange={(event) => setProductForm({ ...productForm, categoryId: event.target.value })}
              >
                <option value="" disabled>
                  Выберите категорию
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Цена
              <input
                min="0"
                required
                step="0.01"
                type="number"
                value={productForm.price}
                onChange={(event) => setProductForm({ ...productForm, price: event.target.value })}
              />
            </label>
            <label>
              Наличие
              <select
                value={productForm.availability}
                onChange={(event) => setProductForm({ ...productForm, availability: event.target.value })}
              >
                <option value="AVAILABLE">В наличии</option>
                <option value="UNAVAILABLE">Нет в наличии</option>
              </select>
            </label>
            <div className={styles.formActions}>
              <button type="submit">{editingId ? 'Сохранить' : 'Добавить'}</button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(''); setProductForm({ ...emptyProduct, categoryId: categories[0]?.id || '' }); }}>
                  Отмена
                </button>
              )}
            </div>
          </form>

          <div className={styles.table}>
            <div className={styles.tableHead}>
              <span>Название</span>
              <span>Категория</span>
              <span>Цена</span>
              <span>Наличие</span>
              <span>Действия</span>
            </div>
            {products.map((product) => (
              <div className={`${styles.tableRow} ${editingId === product.id ? styles.editingRow : ''}`} key={product.id}>
                <span>{product.name}</span>
                <span>{categoriesById[product.categoryId] || product.categoryId}</span>
                <span>{money(Number(product.price))}</span>
                <span>{product.availability}</span>
                <span className={styles.rowActions}>
                  <button type="button" onClick={() => startEdit(product)}>
                    Изменить
                  </button>
                  <button type="button" onClick={() => removeProduct(product.id)}>
                    Удалить
                  </button>
                </span>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className={styles.section}>
          <div className={styles.orders}>
            {orders.map((order) => (
              <article className={styles.order} key={order.id}>
                <div>
                  <h2>#{order.orderNumber}</h2>
                  <p>{order.customerFullName} · {order.customerPhone}</p>
                  <p>{order.deliveryMethod} {order.deliveryAddress ? `· ${order.deliveryAddress}` : ''}</p>
                </div>
                <label>
                  Статус заказа
                  <select value={order.orderStatus} onChange={(event) => changeOrderStatus(order.id, event.target.value)}>
                    {orderStatuses.map((orderStatus) => (
                      <option key={orderStatus} value={orderStatus}>
                        {orderStatus}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Оплата
                  <select value={order.paymentStatus} onChange={(event) => changePaymentStatus(order.id, event.target.value)}>
                    {paymentStatuses.map((paymentStatus) => (
                      <option key={paymentStatus} value={paymentStatus}>
                        {paymentStatus}
                      </option>
                    ))}
                  </select>
                </label>
                <strong>{money(order.items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0))}</strong>
              </article>
            ))}
            {orders.length === 0 && <p>Заказов пока нет</p>}
          </div>
        </section>
      )}
    </div>
  );
}
