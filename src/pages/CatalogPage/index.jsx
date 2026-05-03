import { CatalogLayout } from '../../components/CatalogLayout';
import styles from './style.module.css';

export function CatalogPage() {
  return (
    <div className={styles.page}>
      <h1>Каталог</h1>
      <CatalogLayout />
    </div>
  );
}
