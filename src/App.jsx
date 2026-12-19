import { useState } from 'react';
import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import './App.css';

function App() {
  const [page, setPage] = useState('catalog');

  return (
    <>
      <Header />
      <nav className="section" style={{ paddingBottom: 0 }}>
        <button
          className="button button--secondary"
          onClick={() => setPage('catalog')}
        >
          Каталог
        </button>{' '}
        <button
          className="button button--secondary"
          onClick={() => setPage('order')}
        >
          Заявка
        </button>
      </nav>

      <main>
        {page === 'catalog' ? <CatalogPage /> : <OrderPage />}
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      </footer>
    </>
  );
}

export default App;