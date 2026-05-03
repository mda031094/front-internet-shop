import { CatalogLayout } from '../../components/CatalogLayout';
import { ProductCard } from '../../components/ProductCard';
import { products, recommendedIds } from '../../data/mockData';
import styles from './style.module.css';

export function HomePage() {
  const recommended = products.filter((product) => recommendedIds.includes(product.id));

  return (
    <div className={styles.page}>
      <section className={styles.heroBox}>
        <h1>ГЛАВНАЯ СТРАНИЦА</h1>
        <p>Интернет-магазин световых решений</p>
      </section>

      <section className={styles.sectionBlock}>
        <h2>Рекомендуемые товары</h2>
        <div className={styles.recommendedGrid}>
          {recommended.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      <section className={styles.sectionBlock}>
        <h2>Каталог товаров</h2>
        <CatalogLayout />
      </section>
    </div>
  );
}
