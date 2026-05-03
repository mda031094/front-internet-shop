import { Link } from 'react-router-dom';
import { articles } from '../../data/mockData';

export function ArticlesPage() {
  return (
    <div className="page articles-page">
      <h1>Статьи</h1>
      <div className="articles-list">
        {articles.map((article) => (
          <article className="article-card" key={article.id}>
            <h2>{article.title}</h2>
            <p>{article.excerpt}</p>
            <div className="filter-divider" />
            <Link to={`/articles/${article.id}`}>Читать далее →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
