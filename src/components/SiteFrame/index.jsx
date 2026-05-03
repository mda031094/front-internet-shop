import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function SiteFrame({ children }) {
  const { count } = useCart();

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="logo" to="/">
          ЛОГО
        </Link>
        <nav className="site-nav">
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/articles">Статьи</NavLink>
          <NavLink to="/cart">Корзина{count ? ` (${count})` : ''}</NavLink>
        </nav>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">ПОДВАЛ САЙТА</footer>
    </div>
  );
}
