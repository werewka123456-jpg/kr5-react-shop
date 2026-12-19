import { useState, useEffect } from 'react';
import { getProducts } from '../api/productsApi.js';
import { getPreparedProducts } from '../utils/productUtils.js';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  const [addedCount, setAddedCount] = useState(() => {
    const saved = localStorage.getItem('addedCount');
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem('addedCount', String(addedCount));
  }, [addedCount]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setIsLoading(true);
      setError('');

      try {
        const data = await getProducts({ signal: controller.signal });
        setProducts(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  function handleAddToCart() {
    setAddedCount((prevCount) => prevCount + 1);
  }

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  return (
    <section className="section">
      <h2>Каталог товаров</h2>

      <CatalogControls
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortType={sortType}
        onSortChange={setSortType}
      />

      {isLoading && <p className="catalog-message">Загрузка товаров...</p>}

      {error && (
        <div className="catalog-error">
          <p>{error}</p>
          <button className="button button--secondary" type="button" onClick={handleRetry}>
            Попробовать снова
          </button>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <p className="catalog-message">
            Найдено товаров: {visibleProducts.length}
            {addedCount > 0 && ` | Добавлено в корзину: ${addedCount}`}
          </p>

          {visibleProducts.length === 0 ? (
            <p className="catalog-empty">
              Товары не найдены. Попробуйте изменить запрос.
            </p>
          ) : (
            <ProductList products={visibleProducts} onAdd={handleAddToCart} />
          )}
        </>
      )}
    </section>
  );
}

export default CatalogPage;