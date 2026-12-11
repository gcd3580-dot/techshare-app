import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/atoms/Button.jsx';
import ArticleMeta from '../components/molecules/ArticleMeta.jsx';
import MarkdownBody from '../components/molecules/MarkdownBody.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useArticle } from '../hooks/useArticle.js';
import { request } from '../api.js';

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { article, error } = useArticle(id);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const isOwner = Boolean(user && article?.author === user);

  async function removeArticle() {
    if (!isOwner || deleting || !window.confirm('この記事を削除しますか？')) return;

    setDeleting(true);
    setDeleteError('');
    try {
      await request('/articles/' + encodeURIComponent(id), { method: 'DELETE' });
      navigate('/', { replace: true });
    } catch (problem) {
      setDeleteError(problem.message);
      setDeleting(false);
    }
  }

  return (
    <div className="page-narrow">
      <Link className="back-link" to="/">← 記事一覧へ</Link>
      {error && <p className="message message--error" role="alert">{error}</p>}
      {!article && !error && <p role="status">記事を読み込み中です…</p>}
      {article && (
        <article className="article-detail">
          <h1>{article.title}</h1>
          <ArticleMeta article={article} />
          <MarkdownBody content={article.content} />
          {isOwner && (
            <div className="detail-actions">
              <Link className="button button--outline" to="edit">編集</Link>
              <Button tone="danger" disabled={deleting} onClick={removeArticle}>削除</Button>
            </div>
          )}
          {deleteError && <p className="message message--error" role="alert">{deleteError}</p>}
        </article>
      )}
    </div>
  );
}
