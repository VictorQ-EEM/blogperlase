import React, { useState } from 'react';
import { PlusIcon } from './IconComponents';

interface PostFormProps {
  onAddPost: (text: string, learning: string) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
  const [text, setText] = useState('');
  const [learning, setLearning] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() === '' || learning.trim() === '') {
      setError('Ambos campos son obligatorios.');
      return;
    }
    onAddPost(text, learning);
    setText('');
    setLearning('');
    setError('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="pearl-text" className="block text-lg font-semibold text-slate-700 mb-2">
            Texto Bíblico
          </label>
          <textarea
            id="pearl-text"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-150 ease-in-out text-slate-600"
            placeholder="Pega aquí el versículo o pasaje bíblico..."
          />
        </div>
        <div>
          <label htmlFor="pearl-learning" className="block text-lg font-semibold text-slate-700 mb-2">
            Perla Escondida
          </label>
          <textarea
            id="pearl-learning"
            rows={5}
            value={learning}
            onChange={(e) => setLearning(e.target.value)}
            className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-150 ease-in-out text-slate-600"
            placeholder="¿Qué joya espiritual encontraste en este pasaje y cómo puedes aplicarla?"
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-transform transform hover:scale-105"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Publicar Perla
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;