import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../store/selectors';
import styles from './style.module.css';

export function SiteFrame({ children }) {
  const count = useSelector(selectCartCount);

  return (
    <div className={styles.appShell}>
      <header className={styles.siteHeader}>
        <Link className={styles.logo} to="/">
          ЛОГО
        </Link>
        <nav className={styles.siteNav}>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/articles">Статьи</NavLink>
          <NavLink to="/cart">Корзина{count ? ` (${count})` : ''}</NavLink>
          <NavLink to="/admin">Админ</NavLink>
        </nav>
      </header>

      <main className={styles.siteMain}>{children}</main>

      <footer className={styles.siteFooter}>ПОДВАЛ САЙТА</footer>
    </div>
  );
}
