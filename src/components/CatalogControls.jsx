function CatalogControls({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortType,
  onSortChange
}) {
  return (
    <div className="catalog-controls">
      <input
        type="text"
        className="catalog-controls__search"
        placeholder="Поиск по названию..."
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className="catalog-controls__select"
        value={selectedCategory}
        onChange={(event) => onCategoryChange(event.target.value)}
      >
        <option value="all">Все категории</option>
        <option value="players">Плееры</option>
        <option value="headphones">Наушники</option>
        <option value="vinyl">Винил</option>
        <option value="catalog">Разное</option>
      </select>

      <select
        className="catalog-controls__select"
        value={sortType}
        onChange={(event) => onSortChange(event.target.value)}
      >
        <option value="default">По умолчанию</option>
        <option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option>
        <option value="title-asc">По алфавиту (А-Я)</option>
      </select>
    </div>
  );
}

export default CatalogControls;