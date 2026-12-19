import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
        <CatalogPage />
      </main>
      <footer className="site-footer">
        <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      </footer>
    </>
  );
}

export default App;