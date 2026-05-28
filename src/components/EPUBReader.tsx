'use client';

import { useState } from 'react';
import { ReactReader, ReactReaderStyle } from 'react-reader';
import { useRouter } from 'next/navigation';

interface EPUBReaderProps {
  url: string;
  title: string;
}

export default function EPUBReader({ url, title }: EPUBReaderProps) {
  const router = useRouter();
  const [location, setLocation] = useState<string | number>(0);

  // Kế thừa style mặc định và ghi đè màu Cyberpunk
  const customStyles = {
    ...ReactReaderStyle,
    container: {
      ...ReactReaderStyle.container,
      backgroundColor: '#050515',
    },
    readerArea: {
      ...ReactReaderStyle.readerArea,
      backgroundColor: '#050515',
    },
    tocArea: {
      ...ReactReaderStyle.tocArea,
      background: '#0a0b1e',
      color: '#fff',
    },
    tocButtonExpanded: {
      ...ReactReaderStyle.tocButtonExpanded,
      background: '#0a0b1e',
    },
    titleArea: {
      ...ReactReaderStyle.titleArea,
      display: 'none',
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-white flex flex-col relative">
      {/* Toolbar */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-cyber-darker/90 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)] border-b border-white/5 z-50 flex items-center justify-between px-4">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-white/60 hover:text-neon-purple transition-colors font-medium text-sm z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="hidden sm:inline">Quay lại</span>
        </button>

        <h1 className="font-bold text-white absolute left-1/2 -translate-x-1/2 max-w-[200px] sm:max-w-md truncate text-center z-40 pointer-events-none">
          {title}
        </h1>
        
        {/* Empty div để cân bằng khoảng cách flex-between */}
        <div className="w-20"></div>
      </div>

      <div className="flex-1 pt-14 h-[100vh] relative">
        <div className="h-full">
          <ReactReader
            url={url}
            title={title}
            location={location}
            locationChanged={(epubcfi: string) => setLocation(epubcfi)}
            readerStyles={customStyles}
            epubInitOptions={{
              openAs: 'epub'
            }}
            epubOptions={{
              flow: 'paginated',
              manager: 'continuous'
            }}
            loadingView={
              <div className="flex flex-col items-center justify-center h-full w-full bg-cyber-darker text-neon-purple/80">
                <div className="w-12 h-12 border-4 border-neon-purple/30 border-t-neon-purple rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(79,172,254,0.3)]"></div>
                <span className="animate-pulse tracking-widest text-sm font-bold">LOADING CHAPTER...</span>
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}
