import React, { useState } from 'react';
import type { Post } from '../types';
import { TrashIcon, CopyIcon, CheckIcon, SparklesIcon, RefreshIcon, StarIcon } from './IconComponents';
import { GoogleGenAI } from "@google/genai";

interface PostItemProps {
  post: Post;
  onDeletePost: (id: string) => void;
}

const PostItem: React.FC<PostItemProps> = ({ post, onDeletePost }) => {
  const [isCopied, setIsCopied] = useState(false);
  const [summary, setSummary] = useState('');
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState('');

  const [catchphrase, setCatchphrase] = useState('');
  const [isGeneratingCatchphrase, setIsGeneratingCatchphrase] = useState(false);
  const [catchphraseError, setCatchphraseError] = useState('');

  const formattedDate = new Date(post.createdAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCopy = () => {
    let contentToCopy = `Texto Bíblico:\n${post.text}\n\nPerla Escondida:\n${post.learning}`;
    if (summary) {
      contentToCopy += `\n\nResumen:\n${summary}`;
    }
    navigator.clipboard.writeText(contentToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }).catch(err => {
      console.error('Error al copiar texto: ', err);
      alert('No se pudo copiar el texto.');
    });
  };

  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    setSummaryError('');
    setSummary('');
    setCatchphrase(''); // Reset catchphrase when summary is regenerated
    setCatchphraseError('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Basado en el siguiente texto bíblico y la reflexión personal, genera un resumen en primera persona que comience con frases como "Este texto me enseña que...", "Aprendo de esto que..." o similar. El resumen debe tener de 2 a 3 oraciones y usar un lenguaje muy sencillo y fácil de entender para cualquiera, como si estuviera reflexionando para mí mismo. La idea es capturar la lección principal y su aplicación personal de forma clara y directa.

      Texto Bíblico:
      "${post.text}"

      Reflexión (Perla Escondida):
      "${post.learning}"

      Mi resumen personal:`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setSummary(response.text);

    } catch (err) {
      console.error("Error generating summary:", err);
      setSummaryError('No se pudo generar el resumen. Inténtalo de nuevo.');
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const handleGenerateCatchphrase = async () => {
    if (!summary) return;
    setIsGeneratingCatchphrase(true);
    setCatchphraseError('');
    setCatchphrase('');

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `Basado en el siguiente resumen de una reflexión bíblica, crea una única frase célebre. La frase debe ser corta, impactante, memorable y fácil de recordar.

        Resumen:
        "${summary}"

        Frase Célebre:`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        setCatchphrase(response.text);

    } catch (err) {
        console.error("Error generating catchphrase:", err);
        setCatchphraseError('No se pudo generar la frase. Inténtalo de nuevo.');
    } finally {
        setIsGeneratingCatchphrase(false);
    }
  };

  return (
    <article className="bg-white p-6 rounded-lg shadow-lg transition-shadow hover:shadow-xl relative animate-fade-in">
      <div className="absolute top-4 right-4 flex items-center space-x-2">
        <button
          onClick={handleCopy}
          className={`p-2 rounded-full transition-colors ${
            isCopied
              ? 'bg-emerald-100 text-emerald-600'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
          }`}
          aria-label={isCopied ? 'Copiado al portapapeles' : 'Copiar publicación'}
          disabled={isCopied}
        >
          {isCopied ? <CheckIcon className="h-5 w-5" /> : <CopyIcon className="h-5 w-5" />}
        </button>
        <button
          onClick={() => onDeletePost(post.id)}
          className="p-2 rounded-full text-slate-400 hover:bg-red-100 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
          aria-label="Borrar publicación"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-4">{formattedDate}</p>
      
      <div>
        <h3 className="text-lg font-semibold text-sky-700 mb-2">Texto Bíblico:</h3>
        <p className="text-slate-600 whitespace-pre-wrap bg-slate-50 p-4 rounded-md border-l-4 border-sky-300">
          {post.text}
        </p>
      </div>
      
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-emerald-700 mb-2">Perla Escondida:</h3>
        <p className="text-slate-600 whitespace-pre-wrap bg-emerald-50 p-4 rounded-md border-l-4 border-emerald-300">
          {post.learning}
        </p>
      </div>

      <div className="mt-6 border-t border-slate-200 pt-6">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold text-purple-700">
            Resumen
          </h3>
          {!isGeneratingSummary && (
            <button
              onClick={handleGenerateSummary}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-300 disabled:cursor-not-allowed transition-colors"
            >
              {summary ? (
                <>
                  <RefreshIcon className="h-5 w-5 mr-2" />
                  Regenerar
                </>
              ) : (
                <>
                  <SparklesIcon className="h-5 w-5 mr-2" />
                  Generar
                </>
              )}
            </button>
          )}
        </div>

        {isGeneratingSummary && (
          <div className="mt-4 text-center text-slate-500">
            <p>Analizando la perla y generando resumen...</p>
            <div className="mt-2 h-1 w-full bg-purple-200 rounded-full overflow-hidden">
                <div className="h-1 bg-purple-500 animate-pulse w-full"></div>
            </div>
          </div>
        )}
        {summaryError && <p className="text-red-500 mt-4 bg-red-50 p-3 rounded-md">{summaryError}</p>}
        {summary && !isGeneratingSummary && (
          <div className="mt-4">
            <p className="text-slate-700 whitespace-pre-wrap bg-purple-50 p-4 rounded-md border-l-4 border-purple-300">
              {summary}
            </p>
          </div>
        )}
      </div>

      {summary && !isGeneratingSummary && (
        <div className="mt-6 border-t border-slate-200 pt-6">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-semibold text-indigo-700">
              Frase Célebre
            </h3>
            {!catchphrase && !isGeneratingCatchphrase && (
              <button
                onClick={handleGenerateCatchphrase}
                disabled={isGeneratingCatchphrase}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
              >
                <StarIcon className="h-5 w-5 mr-2" />
                Generar Frase
              </button>
            )}
          </div>
          {isGeneratingCatchphrase && (
            <div className="mt-4 text-center text-slate-500">
              <p>Destilando la esencia en una frase...</p>
              <div className="mt-2 h-1 w-full bg-indigo-200 rounded-full overflow-hidden">
                  <div className="h-1 bg-indigo-500 animate-pulse w-full"></div>
              </div>
            </div>
          )}
          {catchphraseError && <p className="text-red-500 mt-4 bg-red-50 p-3 rounded-md">{catchphraseError}</p>}
          {catchphrase && (
            <div className="mt-4">
              <p className="text-slate-700 italic whitespace-pre-wrap bg-indigo-50 p-4 rounded-md border-l-4 border-indigo-300">
                "{catchphrase}"
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default PostItem;