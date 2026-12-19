import { useState, useEffect } from 'react';
import { products } from '../data/products.js';
import { getPreparedProducts } from '../utils/productUtils.js';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';

function CatalogPage() {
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

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  function handleAddToCart() {
    setAddedCount((prevCount) => prevCount + 1);
  }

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
    </section>
  );
}

export default CatalogPage;