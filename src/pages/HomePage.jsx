import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <section className="home-page">
        <h2>Учебный интернет-магазин SOUNDHUB на React</h2>
        <p>
          Это SPA-версия интернет-магазина, который ранее был реализован на HTML, CSS и JavaScript.
        </p>

        <div className="home-page__actions" style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button button--secondary" to="/order">
            Оставить заявку
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;