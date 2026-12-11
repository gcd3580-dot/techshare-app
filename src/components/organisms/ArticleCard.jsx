import { Link } from 'react-router-dom';
import ArticleMeta from '../molecules/ArticleMeta.jsx';

export default function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <h2>
        <Link to={'/articles/' + encodeURIComponent(article.id)}>{article.title}</Link>
      </h2>
      <ArticleMeta article={article} />
    </article>
  );
}
