'use client';

import { useState, useEffect } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { useRouter } from 'next/navigation';

// Cấu hình Worker từ CDN để giảm tải cho main thread
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// CSS cho React-PDF
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

interface PDFReaderProps {
  url: string;
  title: string;
}

export default function PDFReader({ url, title }: PDFReaderProps) {
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1.2);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
    setLoading(false);
  }

  const prevPage = () => setPageNumber(prev => Math.max(prev - 1, 1));
  const nextPage = () => setPageNumber(prev => Math.min(prev + 1, numPages || 1));

  return (
    <div className="min-h-screen bg-cyber-dark text-white/90 flex flex-col relative overflow-hidden">
      {/* Toolbar */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-cyber-darker/90 backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)] border-b border-white/5 z-50 flex items-center justify-between px-4">
        <button 
          onClick={() => router.push('/')}
          className="flex items-center gap-2 text-white/60 hover:text-neon-blue transition-colors font-medium text-sm z-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="hidden sm:inline">Quay lại</span>
        </button>

        <h1 className="font-bold text-white absolute left-1/2 -translate-x-1/2 max-w-[200px] sm:max-w-md truncate text-center z-40 pointer-events-none">
          {title}
        </h1>
        
        <div className="flex items-center gap-3 z-50">
          <span className="text-sm font-semibold bg-white/10 px-3 py-1 rounded-full border border-white/5">
            Trang {pageNumber} / {numPages || '--'}
          </span>
        </div>
      </div>

      {/* Reader Container */}
      <div className="flex-1 pt-20 pb-20 px-4 md:px-0 flex justify-center h-[100vh] overflow-y-auto">
        <div className="shadow-2xl bg-white transition-transform origin-top" style={{ minHeight: '50vh' }}>
          <Document
            file={url}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="flex flex-col items-center justify-center h-96 text-white/50">
                <div className="w-10 h-10 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-medium animate-pulse">Đang nạp dữ liệu PDF...</p>
              </div>
            }
            error={
              <div className="p-8 text-center text-red-500 max-w-md">
                Lỗi tải trang sách. Vui lòng đảm bảo file là định dạng PDF hợp lệ và server hỗ trợ CORS.
              </div>
            }
          >
            <Page 
              pageNumber={pageNumber} 
              width={typeof window !== 'undefined' ? Math.min(window.innerWidth > 768 ? 800 : window.innerWidth - 32, 1000) : 800}
              className="shadow-2xl rounded-sm overflow-hidden border border-white/10"
              renderTextLayer={false}
              renderAnnotationLayer={false}
              renderMode="canvas"
              loading={
                <div className="h-[800px] w-full bg-cyber-darker relative overflow-hidden rounded-sm border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/10 to-transparent -translate-y-full animate-[shimmer_2s_infinite]"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-neon-blue/50">
                    <div className="w-12 h-12 border-4 border-neon-blue/30 border-t-neon-blue rounded-full animate-spin mb-4 shadow-[0_0_15px_rgba(0,242,254,0.3)]"></div>
                    <span className="animate-pulse tracking-widest text-sm font-bold">LOADING...</span>
                  </div>
                </div>
              }
            />
          </Document>
        </div>
      </div>

      {/* Control Bar (Bottom) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-cyber-darker/90 backdrop-blur-md px-6 py-3 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] border border-white/10 z-50">
        <button 
          onClick={prevPage} 
          disabled={pageNumber <= 1}
          className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:text-white transition-all duration-300 btn-neon-blue"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <span className="font-bold min-w-[80px] text-center text-white/80">
          Trang {pageNumber}
        </span>

        <button 
          onClick={nextPage} 
          disabled={pageNumber >= (numPages || 1)}
          className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue disabled:opacity-30 disabled:hover:bg-white/5 disabled:hover:text-white transition-all duration-300 btn-neon-blue"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
