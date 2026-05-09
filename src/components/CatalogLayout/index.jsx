import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { ProductCard } from '../ProductCard';
import { selectCategories, selectProducts, selectProductsError, selectProductsStatus } from '../../store/selectors';
import styles from './style.module.css';

export function CatalogLayout() {
  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const [category, setCategory] = useState('');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const min = priceFrom === '' ? 0 : Number(priceFrom);
        const max = priceTo === '' ? Infinity : Number(priceTo);
        return (!category || product.category === category) && product.price >= min && product.price <= max;
      }),
    [category, priceFrom, priceTo, products],
  );

  return (
    <div className={styles.catalogLayout}>
      <aside className={styles.filtersPanel}>
        <h3>Фильтры</h3>
        <div className={styles.filterDivider} />
        <strong>Категория</strong>
        {categories.map((item) => (
          <label key={item.id} className={styles.checkRow}>
            <input
              checked={category === item.name}
              name="category"
              onChange={() => setCategory((current) => (current === item.name ? '' : item.name))}
              type="checkbox"
            />{' '}
            {item.name}
          </label>
        ))}
        <strong>Цена</strong>
        <input min="0" onChange={(event) => setPriceFrom(event.target.value)} placeholder="От" type="number" value={priceFrom} />
        <input min="0" onChange={(event) => setPriceTo(event.target.value)} placeholder="До" type="number" value={priceTo} />
      </aside>
      <div className={styles.catalogGrid}>
        {status === 'loading' && <p>Загружаем товары...</p>}
        {error && <p>Каталог открыт на локальных данных: {error}</p>}
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
