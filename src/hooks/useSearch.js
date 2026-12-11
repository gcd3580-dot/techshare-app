import { useMemo } from 'react';

export function useSearch(articles, keyword) {
  return useMemo(() => {
    const query = keyword.trim().toLowerCase();
    return articles.filter((article) =>
      article.title.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query),
    );
  }, [articles, keyword]);
}
