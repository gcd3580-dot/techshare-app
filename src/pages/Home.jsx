import { useEffect, useState } from 'react';
import ArticleCard from '../components/organisms/ArticleCard.jsx';
import { useSearch } from '../hooks/useSearch.js';
import { request } from '../api.js';

export default function Home() {
  const [articles, setArticles] = useState(null);
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState('');
  const loading = articles === null && !error;
  const matches = useSearch(articles ?? [], keyword);

  useEffect(() => {
    const controller = new AbortController();

    request('/articles', { signal: controller.signal })
      .then((items) => {
        // 作成日が新しい順に並べます。同じ日は後から追加した記事が先です。
        const ordered = [...items].reverse();
        ordered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        setArticles(ordered);
      })
      .catch((problem) => {
        if (!controller.signal.aborted) setError(problem.message);
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      <div className="page-heading">
        <h1>学びの記録とナレッジ共有</h1>
        <p>プログラミングで学んだことや、つまずいたときの解決方法を記録・共有する場所です。</p>
      </div>

      <div className="search">
        <label htmlFor="article-search">記事を検索</label>
        <input
          id="article-search"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="例　useEffect"
        />
        <p className="hint">タイトルと本文から検索できます。</p>
      </div>

      <section className="article-list" aria-labelledby="list-heading">
        <div className="list-heading">
          <h2 id="list-heading">記事一覧</h2>
          {articles && <span className="hint" role="status">{matches.length}件</span>}
        </div>
        {loading && <p role="status">記事を読み込み中です…</p>}
        {error && <p className="message message--error" role="alert">{error}</p>}
        {articles && matches.length === 0 && <p className="message">記事が見つかりません。</p>}
        <div className="card-grid">
          {matches.map((article) => <ArticleCard key={article.id} article={article} />)}
        </div>
      </section>
    </>
  );
}
