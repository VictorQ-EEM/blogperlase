
import React from 'react';
import type { Post } from '../types';
import PostItem from './PostItem';

interface PostListProps {
  posts: Post[];
  onDeletePost: (id: string) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDeletePost }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-white rounded-lg shadow-md">
        <p className="text-slate-500 text-lg">Aún no has publicado ninguna perla.</p>
        <p className="text-slate-400 mt-2">¡Usa el formulario de arriba para empezar a compartir tus descubrimientos!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {posts.map(post => (
        <PostItem key={post.id} post={post} onDeletePost={onDeletePost} />
      ))}
    </div>
  );
};

export default PostList;
