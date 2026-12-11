export default function ArticleMeta({ article }) {
  return (
    <p className="article-meta">
      <span>{article.author}</span>
      <time dateTime={article.createdAt}>投稿日 {article.createdAt}</time>
    </p>
  );
}
