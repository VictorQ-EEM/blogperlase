
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import type { Post } from './types';

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    try {
      const storedPosts = localStorage.getItem('bible_pearls_posts');
      if (storedPosts) {
        setPosts(JSON.parse(storedPosts));
      }
    } catch (error) {
      console.error("Failed to load posts from local storage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('bible_pearls_posts', JSON.stringify(posts));
    } catch (error)      {
      console.error("Failed to save posts to local storage", error);
    }
  }, [posts]);

  const addPost = useCallback((text: string, learning: string) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      text,
      learning,
      createdAt: new Date().toISOString(),
    };
    setPosts(prevPosts => [newPost, ...prevPosts]);
  }, []);

  const deletePost = useCallback((id: string) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <PostForm onAddPost={addPost} />
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-700 mb-6 border-b-2 border-slate-300 pb-2">Mis Publicaciones</h2>
          <PostList posts={posts} onDeletePost={deletePost} />
        </div>
      </main>
      <footer className="text-center py-4 text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Perlas Escondidas. Hecho con amor.</p>
      </footer>
    </div>
  );
};

export default App;
