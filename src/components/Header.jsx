import { NavLink } from 'react-router-dom';

function Header() {
  const linkClass = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link';

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__logo" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 'bold' }}>
          SOUNDHUB
        </NavLink>

        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list" style={{ display: 'flex', gap: '8px', listStyle: 'none', margin: 0, padding: 0, flexWrap: 'wrap' }}>
            <li><NavLink to="/" className={linkClass} end>Главная</NavLink></li>
            <li><NavLink to="/catalog" className={linkClass}>Каталог</NavLink></li>
            <li><NavLink to="/order" className={linkClass}>Заявка</NavLink></li>
            <li><NavLink to="/cart" className={linkClass}>Корзина</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;