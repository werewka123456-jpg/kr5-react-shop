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
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
        />
      </div>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{product.description}</p>
      <p className="product-card__price">{formatPrice(finalPrice)}</p>

      <p
        className="product-card__status"
        style={{ color: product.isAvailable ? 'green' : 'red' }}
      >
        {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
      </p>

      <button
        className="button button--primary product-card__button"
        type="button"
        onClick={() => onAdd(product)}
      >
        Добавить
      </button>
    </article>
  );
}

export default ProductCard;