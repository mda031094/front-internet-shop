import { Link, Navigate, useParams } from 'react-router-dom';
import { articles } from '../../data/mockData';
import styles from './style.module.css';

export function ArticlePage() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <article className={styles.page}>
      <Link to="/articles">← Все статьи</Link>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div className={styles.filterDivider} />
      <p>{article.content}</p>
    </article>
  );
}
