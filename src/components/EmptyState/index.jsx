import { Link } from 'react-router-dom';

export function EmptyState({ text, to }) {
  return (
    <div className="empty-state">
      <h2>{text}</h2>
      <Link className="wide-button inline-button" to={to}>
        Перейти в каталог
      </Link>
    </div>
  );
}
