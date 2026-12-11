import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { request } from '../api.js';
import Button from '../components/atoms/Button.jsx';
import MarkdownBody from '../components/molecules/MarkdownBody.jsx';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useArticle } from '../hooks/useArticle.js';

export default function Editor() {
  const { id } = useParams();
  const { user } = useAuth();
  const { article, error } = useArticle(user ? id : undefined);
  const loading = id && !article && !error;

  if (!user || (article && article.author !== user)) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <Link className="back-link" to="/">← 記事一覧へ</Link>
      <div className="page-heading">
        <h1>{id ? '記事の編集' : '記事を書く'}</h1>
      </div>
      {error && <p className="message message--error" role="alert">{error}</p>}
      {loading && <p role="status">記事を読み込み中です…</p>}
      {!loading && !error && <ArticleForm key={id ?? 'new'} article={article} user={user} />}
    </>
  );
}

function ArticleForm({ article, user }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(article?.title ?? '');
  const [content, setContent] = useState(article?.content ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const articlePath = article ? '/articles/' + encodeURIComponent(article.id) : '/';

  async function save(event) {
    event.preventDefault();
    if (saving) return;

    const changes = { title: title.trim(), content: content.trim() };
    if (!changes.title || !changes.content) {
      setError('タイトルと本文を入力してください。');
      return;
    }

    setSaving(true);
    setError('');
    try {
      if (article) {
        // 編集では、投稿者と作成日に触れずにタイトルと本文を送ります。
        await request(articlePath, { method: 'PATCH', body: changes });
      } else {
        const createdAt = new Date().toLocaleDateString('ja-JP', {
          year: 'numeric', month: '2-digit', day: '2-digit',
        }).replaceAll('/', '-');
        await request('/articles', { method: 'POST', body: { ...changes, author: user, createdAt } });
      }
      navigate('/');
    } catch (problem) {
      setError(problem.message);
      setSaving(false);
    }
  }

  return (
    <form className="editor-form" onSubmit={save}>
      <div className="field">
        <label htmlFor="title">タイトル</label>
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
      </div>
      <div className="editor-columns">
        <div className="field">
          <label htmlFor="content">本文</label>
          <p className="hint" id="markdown-help">
            見出しは「## 見出し」、箇条書きは「- リスト」と入力します。
          </p>
          <textarea
            id="content"
            rows={11}
            aria-describedby="markdown-help"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
          />
        </div>
        <section className="preview-panel" aria-labelledby="preview-heading">
          <h2 id="preview-heading">プレビュー</h2>
          {content.trim()
            ? <MarkdownBody content={content} />
            : <p className="hint">本文を入力するとここに表示されます。</p>}
        </section>
      </div>
      {error && <p className="message message--error" role="alert">{error}</p>}
      <div className="detail-actions">
        <Button type="submit" disabled={saving}>{article ? '更新する' : '投稿する'}</Button>
        <Link className="button button--plain" to={articlePath}>キャンセル</Link>
      </div>
    </form>
  );
}
