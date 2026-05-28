'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface Book {
  _id: string;
  title: string;
  author: string;
  category: string;
  coverImageUrl: string;
  fileType: string;
  views?: number;
}

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // States for Delete Modal
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const router = useRouter();

  const fetchBooks = async () => {
    setIsLoading(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${apiUrl}/books`);
      const result = await response.json();
      if (result.success) {
        setBooks(result.data);
      }
    } catch (error) {
      console.error('Lỗi khi tải danh sách sách:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const openDeleteModal = (book: Book) => {
    setBookToDelete(book);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setBookToDelete(null);
  };

  const confirmDelete = async () => {
    if (!bookToDelete) return;
    setIsDeleting(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${apiUrl}/books/${bookToDelete._id}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (response.ok && result.success) {
        // Tắt modal và tải lại danh sách
        closeDeleteModal();
        fetchBooks();
      } else {
        alert(`Lỗi: ${result.message}`);
      }
    } catch (error) {
      console.error('Lỗi khi xóa sách:', error);
      alert('Lỗi kết nối mạng khi xóa sách.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple tracking-wider mb-2">
              QUẢN LÝ SÁCH
            </h1>
            <p className="text-white/50 text-sm">Trung tâm điều khiển dữ liệu sách Cyberpunk</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push('/')}
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-semibold"
            >
              Về Trang Chủ
            </button>
            <button 
              onClick={() => router.push('/admin/upload')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold text-sm shadow-[0_0_20px_rgba(255,0,127,0.4)] hover:shadow-[0_0_30px_rgba(255,0,127,0.6)] hover:-translate-y-1 transition-all"
            >
              + Thêm Sách Mới
            </button>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <div 
                key={book._id}
                className="group relative bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:bg-white/[0.05] hover:border-neon-purple/50 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden mb-5 bg-cyber-darker">
                  <Image 
                    src={book.coverImageUrl || 'https://via.placeholder.com/300x400'} 
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-cyber-darker/80 backdrop-blur-md rounded border border-white/10 text-[10px] font-bold text-neon-blue uppercase">
                    {book.fileType}
                  </div>
                </div>
                
                <h3 className="font-bold text-lg mb-1 line-clamp-1">{book.title}</h3>
                <p className="text-sm text-white/50 mb-4">{book.author}</p>
                
                <div className="mt-auto grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                  <button 
                    onClick={() => router.push(`/admin/edit/${book._id}`)}
                    className="flex items-center justify-center gap-2 py-2 rounded-lg bg-neon-blue/10 text-neon-blue hover:bg-neon-blue hover:text-cyber-dark font-semibold text-sm transition-colors"
                  >
                    Sửa
                  </button>
                  <button 
                    onClick={() => openDeleteModal(book)}
                    className="flex items-center justify-center gap-2 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white font-semibold text-sm transition-colors"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && bookToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-cyber-darker border border-red-500/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(239,68,68,0.2)] transform scale-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6 text-red-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center mb-2">Xóa Sách Này?</h3>
            <p className="text-center text-white/60 mb-8">
              Bạn có chắc chắn muốn xóa cuốn <strong className="text-white">"{bookToDelete.title}"</strong> không? Hành động này sẽ xóa luôn cả file trên Supabase và không thể hoàn tác.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 font-semibold transition-colors disabled:opacity-50"
              >
                Hủy
              </button>
              <button 
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all disabled:opacity-50 flex items-center justify-center"
              >
                {isDeleting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  'Chắc Chắn Xóa'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
