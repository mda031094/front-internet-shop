import { ProductCard } from '../ProductCard';
import { products } from '../../data/mockData';
import styles from './style.module.css';

const categories = ['Лампы накаливания', 'LED лампы', 'Люминесцентные'];

export function CatalogLayout() {
  return (
    <div className={styles.catalogLayout}>
      <aside className={styles.filtersPanel}>
        <h3>Фильтры</h3>
        <div className={styles.filterDivider} />
        <strong>Категория</strong>
        {categories.map((category) => (
          <label key={category} className={styles.checkRow}>
            <input type="checkbox" /> {category}
          </label>
        ))}
        <strong>Цена</strong>
        <input placeholder="От" />
        <input placeholder="До" />
      </aside>
      <div className={styles.catalogGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
