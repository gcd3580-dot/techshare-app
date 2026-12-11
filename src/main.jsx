import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Layout from './components/templates/Layout.jsx';
import { AuthProvider } from './contexts/AuthContext.jsx';
import Home from './pages/Home.jsx';
import Article from './pages/Article.jsx';
import Editor from './pages/Editor.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="articles/:id" element={<Article />} />
          <Route path="create" element={<Editor />} />
          <Route path="articles/:id/edit" element={<Editor />} />
          <Route
            path="*"
            element={<><h1>ページが見つかりません</h1><Link to="/">記事一覧へ</Link></>}
          />
        </Route>
      </Routes>
    </AuthProvider>
  </BrowserRouter>,
);
