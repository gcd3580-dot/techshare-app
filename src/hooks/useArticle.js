import { useEffect, useState } from 'react';
import { request } from '../api.js';

export function useArticle(id) {
  const [result, setResult] = useState({});

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    request('/articles/' + encodeURIComponent(id), { signal: controller.signal })
      .then((article) => setResult({ id, article }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ id, error: error.message });
      });

    return () => controller.abort();
  }, [id]);

  // URL が切り替わった直後は、前の記事を一瞬だけ表示しないようにします。
  return result.id === id ? result : {};
}
