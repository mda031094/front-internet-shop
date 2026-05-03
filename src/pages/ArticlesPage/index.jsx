import { Link } from 'react-router-dom';
import { articles } from '../../data/mockData';
import styles from './style.module.css';

export function ArticlesPage() {
  return (
    <div className={styles.page}>
      <h1>Статьи</h1>
      <div className={styles.articlesList}>
        {articles.map((article) => (
          <article className={styles.articleCard} key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.excerpt}</p>
            <div className={styles.filterDivider} />
            <Link to={`/articles/${article.id}`}>Читать далее →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
