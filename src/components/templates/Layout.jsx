import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import Button from '../atoms/Button.jsx';

export default function Layout() {
  const { user, login, logout } = useAuth();

  return (
    <>
      <header className="site-header">
        <div className="frame header-row">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">T</span>
            TechShare
          </Link>
          <nav className="header-actions" aria-label="ユーザーメニュー">
            {user ? (
              <>
                <span className="greeting">ようこそ、{user}さん</span>
                <Link to="/create" className="button button--primary">記事を書く</Link>
                <Button tone="plain" onClick={logout}>ログアウト</Button>
              </>
            ) : (
              <Button tone="outline" onClick={login}>ログイン</Button>
            )}
          </nav>
        </div>
      </header>
      <main className="frame main-content">
        <Outlet />
      </main>
    </>
  );
}
