'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

export default function AdminEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Văn học',
    description: '',
  });

  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [bookFile, setBookFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
        const response = await fetch(`${apiUrl}/books/${id}`);
        const result = await response.json();
        
        if (result.success) {
          setFormData({
            title: result.data.title,
            author: result.data.author,
            category: result.data.category || 'Văn học',
            description: result.data.description || '',
          });
        } else {
          setMessage({ type: 'error', text: 'Không tìm thấy thông tin sách.' });
        }
      } catch (error) {
        setMessage({ type: 'error', text: 'Lỗi tải dữ liệu.' });
      } finally {
        setIsFetching(false);
      }
    };
    if (id) fetchBook();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (e.target.name === 'coverImage') {
        setCoverImage(e.target.files[0]);
      } else if (e.target.name === 'bookFile') {
        setBookFile(e.target.files[0]);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const submitData = new FormData();
      submitData.append('title', formData.title);
      submitData.append('author', formData.author);
      submitData.append('category', formData.category);
      submitData.append('description', formData.description);
      
      if (coverImage) submitData.append('coverImage', coverImage);
      if (bookFile) submitData.append('bookFile', bookFile);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';
      const response = await fetch(`${apiUrl}/books/${id}`, {
        method: 'PUT',
        body: submitData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setMessage({ type: 'success', text: 'Cập nhật sách thành công!' });
      } else {
        setMessage({ type: 'error', text: result.message || 'Có lỗi xảy ra từ máy chủ.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Lỗi kết nối mạng. Không thể liên lạc với Backend.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-cyber-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-dark text-white py-10 px-4 font-sans">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink tracking-tight mb-2">Chỉnh Sửa Sách</h1>
            <p className="text-white/50 text-sm">Cập nhật thông tin cho cuốn sách.</p>
          </div>
          <button 
            onClick={() => router.push('/admin/books')}
            className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all font-medium text-sm"
          >
            ← Danh Sách
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-cyber-darker rounded-[2rem] border border-white/10 p-8 sm:p-10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          
          {message.text && (
            <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 border ${message.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
              <span className="font-semibold text-sm">{message.text}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/80">Tên sách <span className="text-neon-pink">*</span></label>
                <input 
                  type="text" 
                  name="title" 
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all text-sm text-white placeholder:text-white/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/80">Tác giả <span className="text-neon-pink">*</span></label>
                <input 
                  type="text" 
                  name="author" 
                  required
                  value={formData.author}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all text-sm text-white placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80">Thể loại</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-cyber-dark border border-white/10 rounded-xl focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all text-sm text-white appearance-none"
              >
                <option value="Văn học">Văn học</option>
                <option value="Kỹ năng sống">Kỹ năng sống</option>
                <option value="Công nghệ">Công nghệ thông tin</option>
                <option value="Kinh tế">Kinh tế - Kinh doanh</option>
                <option value="Tâm lý">Tâm lý học</option>
                <option value="Khác">Thể loại khác</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-white/80">Mô tả ngắn</label>
              <textarea 
                name="description" 
                rows={4}
                value={formData.description}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all text-sm text-white placeholder:text-white/20 resize-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="space-y-3">
                <label className="text-sm font-bold text-neon-blue flex items-center gap-2">Thay Ảnh bìa (Tùy chọn)</label>
                <div className="relative border-2 border-dashed border-neon-blue/30 rounded-2xl bg-neon-blue/5 hover:bg-neon-blue/10 transition-colors p-6 text-center cursor-pointer group">
                  <input type="file" name="coverImage" accept=".jpg,.jpeg,.png" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="text-white/50 text-xs group-hover:text-neon-blue transition-colors">
                    {coverImage ? <span className="font-semibold text-neon-blue">{coverImage.name}</span> : 'Bỏ trống nếu giữ nguyên ảnh cũ'}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-neon-purple flex items-center gap-2">Thay File Sách (Tùy chọn)</label>
                <div className="relative border-2 border-dashed border-neon-purple/30 rounded-2xl bg-neon-purple/5 hover:bg-neon-purple/10 transition-colors p-6 text-center cursor-pointer group">
                  <input type="file" name="bookFile" accept=".pdf,.epub,.txt" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                  <div className="text-white/50 text-xs group-hover:text-neon-purple transition-colors">
                    {bookFile ? <span className="font-semibold text-neon-purple">{bookFile.name}</span> : 'Bỏ trống nếu giữ nguyên file cũ'}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-90 text-white font-black rounded-xl shadow-[0_0_20px_rgba(255,0,127,0.4)] transition-all disabled:opacity-50 flex items-center justify-center text-lg"
              >
                {isLoading ? 'ĐANG LƯU...' : 'CẬP NHẬT THÔNG TIN'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
