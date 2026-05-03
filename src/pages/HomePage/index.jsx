import { CatalogLayout } from '../../components/CatalogLayout';
import { ProductCard } from '../../components/ProductCard';
import { products, recommendedIds } from '../../data/mockData';

export function HomePage() {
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
