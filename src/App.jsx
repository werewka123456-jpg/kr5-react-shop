import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import { products } from './data/products.js';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main className="section">
        <h2>Каталог товаров</h2>
        <ProductList products={products} />
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      </footer>
    </>
  );
}

export default App;