import { Link, Navigate, useParams } from 'react-router-dom';
import { articles } from '../../data/mockData';

export function ArticlePage() {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  return (
    <article className="page article-page">
      <Link to="/articles">← Все статьи</Link>
      <h1>{article.title}</h1>
      <p>{article.excerpt}</p>
      <div className="filter-divider" />
      <p>{article.content}</p>
    </article>
  );
}
