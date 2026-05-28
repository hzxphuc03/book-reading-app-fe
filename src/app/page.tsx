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
  bookFileUrl: string;
  fileType: string;
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchBooks = async () => {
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

    fetchBooks();
  }, []);

  // Lấy cuốn sách đầu tiên làm Sách Nổi Bật
  const featuredBook = books.length > 0 ? books[0] : null;
  const regularBooks = books.slice(1);

  return (
    <div className="min-h-screen bg-cyber-dark text-white selection:bg-neon-pink selection:text-white font-sans overflow-x-hidden">

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-cyber-darker/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => router.push('/')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-[0_0_15px_rgba(0,242,254,0.5)]">
              <span className="font-black text-xl text-cyber-dark">HP</span>
            </div>
            <span className="text-2xl font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              HAIPHUC'S <span className="text-neon-blue">BOOKS READER</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Tìm kiếm sách..."
                className="w-64 h-10 pl-10 pr-4 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all placeholder:text-white/30 text-sm"
              />
              <svg className="w-4 h-4 absolute left-4 top-3 text-white/40 group-focus-within:text-neon-purple transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button
              onClick={() => router.push('/admin/books')}
              className="px-5 py-2 rounded-full border border-neon-pink/50 text-neon-pink hover:bg-neon-pink hover:text-white hover:shadow-[0_0_20px_rgba(255,0,127,0.4)] transition-all font-semibold text-sm"
            >
              Quản Trị Viên
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Hero Section */}
        {isLoading ? (
          <div className="h-[400px] rounded-3xl bg-white/5 animate-pulse border border-white/10"></div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-8 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
                Kho tri thức số tương lai
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                Khám phá <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink drop-shadow-lg">
                  Không Gian
                </span> <br />
                Sách Điện Tử.
              </h1>
              <p className="text-lg text-white/50 max-w-lg leading-relaxed">
                Đắm chìm vào những câu chuyện viễn tưởng, kiến thức công nghệ và vô vàn tựa sách hấp dẫn với trải nghiệm đọc xuyên không gian.
              </p>
              <div className="flex gap-4 pt-4">
                <button className="px-8 py-4 rounded-xl bg-neon-blue text-cyber-dark font-bold text-lg hover:shadow-[0_0_30px_rgba(0,242,254,0.6)] hover:-translate-y-1 transition-all duration-300">
                  Khám Phá Ngay
                </button>
                <button className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 font-bold text-lg hover:bg-white/10 transition-all duration-300">
                  Xem Thể Loại
                </button>
              </div>
            </div>

            {/* Featured Book Card */}
            {featuredBook && (
              <div className="relative group perspective mx-auto w-full max-w-md">
                {/* Glow Background */}
                <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-[2rem] blur opacity-40 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"></div>

                {/* Glass Card */}
                <div className="relative bg-cyber-darker border border-white/10 p-6 rounded-[2rem] flex flex-col items-center transform transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="w-full aspect-[2/3] relative rounded-xl overflow-hidden shadow-2xl mb-6">
                    <Image
                      src={featuredBook.coverImageUrl || 'https://via.placeholder.com/400x600'}
                      alt={featuredBook.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-neon-pink text-white text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_10px_rgba(255,0,127,0.8)]">
                      HOT NHẤT TUẦN
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-2 line-clamp-1">{featuredBook.title}</h3>
                  <p className="text-white/50 mb-6">{featuredBook.author}</p>

                  <button
                    onClick={() => router.push(`/read/${featuredBook._id}`)}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold hover:shadow-[0_0_20px_rgba(79,172,254,0.5)] transition-all"
                  >
                    Đọc Ngay Bây Giờ
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Popular List */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <span className="w-2 h-8 bg-neon-pink rounded-full shadow-[0_0_10px_rgba(255,0,127,0.8)]"></span>
              Đọc Nhiều Tuần Này
            </h2>
            <button className="text-white/50 hover:text-neon-blue transition-colors text-sm font-medium">
              Xem tất cả →
            </button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-80 rounded-2xl bg-white/5 animate-pulse border border-white/10"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {regularBooks.map((book) => (
                <div
                  key={book._id}
                  className="group bg-white/[0.02] border border-white/5 rounded-2xl p-4 hover:bg-white/[0.04] hover:border-neon-blue/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,254,0.15)] flex flex-col"
                >
                  <div className="relative aspect-[2/3] w-full rounded-xl overflow-hidden mb-4 bg-cyber-darker">
                    <Image
                      src={book.coverImageUrl || 'https://via.placeholder.com/300x450'}
                      alt={book.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay Play Button */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => router.push(`/read/${book._id}`)}
                        className="w-14 h-14 rounded-full bg-neon-blue/90 text-cyber-dark flex items-center justify-center shadow-[0_0_20px_rgba(0,242,254,0.6)] transform scale-50 group-hover:scale-100 transition-all duration-300 delay-100"
                      >
                        <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-neon-purple mb-2 tracking-wider uppercase">
                      {book.category || 'Khác'}
                    </span>
                    <h3 className="font-bold text-lg mb-1 line-clamp-1 group-hover:text-neon-blue transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-sm text-white/40 mb-4">{book.author}</p>

                    <div className="mt-auto flex items-center justify-between text-xs text-white/30 border-t border-white/5 pt-3">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        {book.fileType.toUpperCase()}
                      </span>
                      <button
                        onClick={() => router.push(`/read/${book._id}`)}
                        className="text-neon-pink hover:text-white transition-colors font-medium"
                      >
                        Đọc Ngay
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
