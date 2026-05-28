'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface TXTReaderProps {
  url: string;
  title: string;
}

export default function TXTReader({ url, title }: TXTReaderProps) {
  const router = useRouter();
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchText = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Không thể tải tệp văn bản');
        }
        const text = await response.text();
        setContent(text);
      } catch (err) {
        setError('Lỗi kết nối tải văn bản. Vui lòng kiểm tra lại CORS hoặc URL.');
      } finally {
        setLoading(false);
      }
    };

    fetchText();
  }, [url]);

  return (
    <div className="min-h-screen bg-cyber-dark text-white/90 flex flex-col relative overflow-hidden">
      {/* Toolbar */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-cyber-darker/90 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)] border-b border-white/5 z-50 flex items-center justify-between px-4">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-white/60 hover:text-neon-pink transition-colors font-medium text-sm z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="hidden sm:inline">Quay lại</span>
        </button>

        <h1 className="font-bold text-white absolute left-1/2 -translate-x-1/2 max-w-[200px] sm:max-w-md truncate text-center z-40 pointer-events-none">
          {title}
        </h1>
        
        <div className="w-20"></div>
      </div>

      {/* Reader Container */}
      <div className="flex-1 pt-20 pb-20 px-4 md:px-0 flex justify-center h-[100vh] overflow-y-auto">
        <div className="w-full max-w-3xl bg-cyber-darker border border-white/5 shadow-2xl rounded-2xl p-6 md:p-12">
          {loading ? (
            <div className="space-y-4">
              <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse"></div>
              <div className="h-4 bg-white/5 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse"></div>
              <div className="h-4 bg-white/5 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-white/5 rounded w-2/3 animate-pulse"></div>
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-500 bg-red-500/10 rounded-2xl border border-red-500/20 font-sans">
              {error}
            </div>
          ) : (
            <pre className="whitespace-pre-wrap font-sans text-lg leading-relaxed text-white/80">
              {content}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
