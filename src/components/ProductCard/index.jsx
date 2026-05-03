import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { money } from '../../utils/format';

export function ProductCard({ product, compact = false }) {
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
