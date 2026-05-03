import { Link } from 'react-router-dom';
import styles from './style.module.css';

export function EmptyState({ text, to }) {
  return (
    <div className={styles.emptyState}>
      <h2>{text}</h2>
      <Link className={`${styles.wideButton} ${styles.inlineButton}`} to={to}>
        Перейти в каталог
      </Link>
    </div>
  );
}
