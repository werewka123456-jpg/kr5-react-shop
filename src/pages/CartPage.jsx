import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <section className="cart-page section">
        <h2>Корзина</h2>
        <p>
          На данном этапе корзина является заготовкой. Полноценная логика корзины может быть реализована как самостоятельная доработка.
        </p>

        <Link className="button button--primary" to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    </main>
  );
}

export default CartPage;