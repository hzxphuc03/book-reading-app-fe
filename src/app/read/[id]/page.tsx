'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';

// Import động các Reader
const PDFReader = dynamic(() => import('@/components/PDFReader'), { 
  ssr: false,
  loading: () => <ReaderLoading />
});

const EPUBReader = dynamic(() => import('@/components/EPUBReader'), { 
  ssr: false,
  loading: () => <ReaderLoading />
});

const TXTReader = dynamic(() => import('@/components/TXTReader'), { 
  ssr: false,
  loading: () => <ReaderLoading />
});

// Giao diện loading dùng chung
const ReaderLoading = () => (
  <div className="min-h-screen bg-[#f4ecd8] flex flex-col items-center justify-center">
    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-slate-800 mb-4"></div>
    <span className="text-slate-600 font-medium font-sans text-sm tracking-wide">Đang tải sách...</span>
  </div>
);

interface BookDetail {
  _id: string;
  title: string;
  bookFileUrl: string;
  fileType?: string;
}

export default function ReadBookPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [book, setBook] = useState<BookDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
        const res = await fetch(`${apiUrl}/books/${id}`);
        const data = await res.json();
        
        if (data.success) {
          if (!data.data.bookFileUrl) {
            setError('Cuốn sách này chưa được cập nhật file PDF.');
          } else {
            setBook(data.data);
          }
        } else {
          setError('Không tìm thấy thông tin cuốn sách.');
        }
      } catch (err) {
        setError('Lỗi kết nối tới máy chủ.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBookDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 bg-blue-100 rounded-full mb-4"></div>
          <p className="text-slate-500 font-medium">Đang chuẩn bị trang sách...</p>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Đã xảy ra lỗi</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <a href="/" className="inline-block bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors">
            Về Trang Chủ
          </a>
        </div>
      </div>
    );
  }

  // Nếu chưa có fileType (do sách cũ), mặc định coi là PDF
  const type = (book.fileType || 'pdf').toLowerCase();

  switch (type) {
    case 'epub':
      return <EPUBReader url={book.bookFileUrl} title={book.title} />;
    case 'txt':
      return <TXTReader url={book.bookFileUrl} title={book.title} />;
    case 'pdf':
      return <PDFReader url={book.bookFileUrl} title={book.title} />;
    default:
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full">
            <h2 className="text-xl font-bold text-slate-800 mb-2">Định dạng chưa hỗ trợ</h2>
            <p className="text-slate-600 mb-6">Định dạng .{type} hiện chưa được hỗ trợ trên trình đọc này.</p>
            <a href="/" className="inline-block bg-slate-100 text-slate-700 font-semibold px-6 py-2.5 rounded-xl hover:bg-slate-200 transition-colors">
              Quay lại
            </a>
          </div>
        </div>
      );
  }
}
