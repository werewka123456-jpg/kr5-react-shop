import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function ProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setIsLoading(true);
      setError('');

      try {
        const data = await getProductById(productId, { signal: controller.signal });
        setProduct(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId]);

  if (isLoading) {
    return (
      <main className="app-main">
        <section className="product-page section">
          <p>Загрузка товара...</p>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <section className="product-page section">
          <h2>Ошибка</h2>
          <p>{error}</p>
          <Link className="button button--primary" to="/catalog">
            Вернуться в каталог
          </Link>
        </section>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="app-main">
        <section className="product-page section">
          <h2>Товар не найден</h2>
          <p>Проверьте адрес страницы или вернитесь в каталог.</p>
          <Link className="button button--primary" to="/catalog">
            Вернуться в каталог
          </Link>
        </section>
      </main>
    );
  }

  const finalPrice = product.discountPercent
    ? product.price - (product.price * product.discountPercent) / 100
    : product.price;

  return (
    <main className="app-main">
      <section className="product-page section">
        <Link className="back-link" to="/catalog">
          ← Назад в каталог
        </Link>

        <article className="product-details" style={{ display: 'flex', gap: '24px', marginTop: '16px', flexWrap: 'wrap' }}>
          {product.image && (
            <img
              className="product-details__image"
              src={product.image}
              alt={product.title}
              style={{ maxWidth: '400px', width: '100%', borderRadius: '8px' }}
            />
          )}

          <div className="product-details__info" style={{ flex: 1, minWidth: '280px' }}>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p><strong>Категория:</strong> {product.category}</p>
            <p><strong>Рейтинг:</strong> {product.rating} ★</p>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
              {formatPrice(finalPrice)}
            </p>
            <p style={{ color: product.isAvailable ? 'green' : 'red', fontWeight: 'bold' }}>
              {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}

export default ProductPage;