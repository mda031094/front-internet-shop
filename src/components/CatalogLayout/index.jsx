import { ProductCard } from '../ProductCard';
import { products } from '../../data/mockData';

const categories = ['Лампы накаливания', 'LED лампы', 'Люминесцентные'];

export function CatalogLayout() {
  return (
    <div className="catalog-layout">
      <aside className="filters-panel">
        <h3>Фильтры</h3>
        <div className="filter-divider" />
        <strong>Категория</strong>
        {categories.map((category) => (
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
