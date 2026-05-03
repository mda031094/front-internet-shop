import { Navigate, useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/mockData';
import { money } from '../../utils/format';

export function ProductPage() {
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
