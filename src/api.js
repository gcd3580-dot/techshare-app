// 公開環境の URL は Vercel 側で設定します。ローカルでは Vite が転送します。
const apiUrl = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export async function request(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(apiUrl + path, {
    method,
    signal,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 404) {
    throw new Error('記事が見つかりません。');
  }
  if (!response.ok) {
    throw new Error('通信に失敗しました。時間をおいてもう一度お試しください。');
  }

  if (method === 'DELETE') return;
  return response.json();
}
