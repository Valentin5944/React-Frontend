import { Header } from './components/Header.tsx';
import { PostList } from './components/PostList.tsx';
import './App.css';
import { useGetPostsQuery } from './api/baseApi.ts';
import { AuthPanel } from './components/AuthPanel.tsx';

function App() {
  const { data: posts, isLoading, isError } = useGetPostsQuery();

  let content;

  if (isLoading) {
    content = (
      <main className="post-list-container">
        <p className="status-message">Завантаження</p>
      </main>
    );
  } else if (isError) {
    content = (
      <main className="post-list-container">
        <p className="status-message status-error">
          Не вдалося завантажити пости
        </p>
      </main>
    );
  } else if (!posts || posts.length === 0) {
    content = (
      <main className="post-list-container">
        <p className="status-message">Немає постів</p>
      </main>
    );
  } else {
    content = <PostList posts={posts} />;
  }

  return (
    <div className="app-wrapper">
      <Header />
      <AuthPanel />
      {content}
    </div>
  );
}

export default App;