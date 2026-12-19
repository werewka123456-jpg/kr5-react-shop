import { Link } from 'react-router-dom';

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function ProductCard({ product, onAdd }) {
  const finalPrice = product.discountPercent
    ? product.price - (product.price * product.discountPercent) / 100
    : product.price;

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img className="product-card__image" src={product.image} alt={product.title} />
      </div>
      <h3 className="product-card__title">
        <Link to={`/catalog/${product.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
          {product.title}
        </Link>
      </h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">{formatPrice(finalPrice)}</p>
      <p className="product-card__status" style={{ color: product.isAvailable ? 'green' : 'red' }}>
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <Link className="button button--secondary" to={`/catalog/${product.id}`} style={{ flex: 1 }}>
          Подробнее
        </Link>
        <button
          className="button button--primary"
          type="button"
          onClick={() => onAdd(product)}
          style={{ flex: 1 }}
        >
          Добавить
        </button>
      </div>
    </article>
  );
}

export default ProductCard;