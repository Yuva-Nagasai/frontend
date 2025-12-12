import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { blogsAPI, uploadAPI } from '../../utils/api';
import { useTheme } from '../../context/ThemeContext';
import Modal from '../../components/Modal';
import Footer from '../../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiUpload,
  FiBookOpen,
  FiCheckCircle,
  FiX,
  FiSearch,
  FiArrowLeft
} from 'react-icons/fi';

const AdminBlogsManagement = () => {
  const { theme, toggleTheme } = useTheme();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [search, setSearch] = useState('');
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    tags: '',
    read_time: '',
    cover_image_url: '',
    author: '',
    published: true
  });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await blogsAPI.getAllAdmin();
      const list = res.data.blogs || [];
      setBlogs(list);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (blog = null) => {
    setEditingBlog(blog);
    if (blog) {
      setFormData({
        title: blog.title || '',
        summary: blog.summary || '',
        content: blog.content || '',
        tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : (blog.tags || ''),
        read_time: blog.read_time || '',
        cover_image_url: blog.cover_image_url || '',
        author: blog.author || '',
        published: blog.published ?? true
      });
    } else {
      setFormData({
        title: '',
        summary: '',
        content: '',
        tags: '',
        read_time: '',
        cover_image_url: '',
        author: '',
        published: true
      });
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.summary.trim() || !formData.content.trim()) {
      alert('Title, Summary, and Content are required.');
      return;
    }

    const payload = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : []
    };

    try {
      if (editingBlog) {
        await blogsAPI.update(editingBlog.id, payload);
      } else {
        await blogsAPI.create(payload);
      }
      setShowModal(false);
      setEditingBlog(null);
      await fetchBlogs();
    } catch (error) {
      console.error('Error saving blog:', error?.response?.data || error);
      alert(error?.response?.data?.error || 'Error saving blog');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog?')) return;
    try {
      await blogsAPI.delete(id);
      setBlogs(prev => prev.filter(b => b.id !== id));
    } catch (error) {
      console.error('Error deleting blog:', error);
      alert('Error deleting blog');
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;
    setUploadingImage(true);
    try {
      const res = await uploadAPI.uploadImage(file);
      let url = res.data.url;
      if (url.startsWith('/')) {
        const base = (import.meta.env.VITE_API_URL || window.location.origin).replace(/\/api$/, '');
        url = `${base}${url}`;
      }
      setFormData(prev => ({ ...prev, cover_image_url: url }));
    } catch (error) {
      console.error('Upload error:', error);
      alert('Image upload failed');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) handleImageUpload(file);
    e.target.value = '';
  };

  const filteredBlogs = blogs.filter((blog) => {
    const q = search.toLowerCase();
    return (
      blog.title?.toLowerCase().includes(q) ||
      blog.summary?.toLowerCase().includes(q) ||
      blog.author?.toLowerCase().includes(q)
    );
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <div className="sticky top-0 z-40 backdrop-blur bg-opacity-80 border-b"
        style={{ backgroundColor: theme === 'dark' ? 'rgba(3,7,18,0.85)' : 'rgba(255,255,255,0.9)' }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${theme === 'dark' ? 'border-gray-700 text-gray-300' : 'border-gray-200 text-gray-700'}`}
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Admin Panel</p>
              <h1 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Blogs Management</h1>
            </div>
          </div>
          <Link
            to="/academy/admin"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-semibold ${theme === 'dark' ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-gray-200 text-gray-800 hover:bg-gray-100'}`}
          >
            <FiArrowLeft /> Dashboard
          </Link>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Blog Posts</h2>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage academy blog posts.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`relative ${theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'} border rounded-xl`}>
              <FiSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search blogs..."
                className={`pl-10 pr-4 py-2 rounded-xl bg-transparent focus:outline-none ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
              />
            </div>
            <button
              onClick={() => openModal(null)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${theme === 'dark' ? 'bg-electric-green text-black' : 'bg-accent-red text-white'}`}
            >
              <FiPlus /> New Blog
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className={`p-6 rounded-xl animate-pulse ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
                <div className={`h-32 rounded-xl ${theme === 'dark' ? 'bg-dark-lighter' : 'bg-gray-100'}`} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {filteredBlogs.map((blog) => (
              <div key={blog.id} className={`rounded-2xl border p-5 space-y-3 ${theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${theme === 'dark' ? 'bg-electric-blue/15 text-electric-blue' : 'bg-accent-red/10 text-accent-red'}`}>
                      <FiBookOpen />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{blog.title}</h3>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{blog.read_time || 'Read time N/A'}</p>
                    </div>
                  </div>
                  {blog.published ? (
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${theme === 'dark' ? 'text-electric-green' : 'text-green-700'}`}>
                      <FiCheckCircle /> Published
                    </span>
                  ) : (
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                      <FiX /> Draft
                    </span>
                  )}
                </div>
                <p className={`text-sm line-clamp-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{blog.summary}</p>
                <div className="flex items-center justify-between">
                  <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Author: {blog.author || 'Admin'}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal(blog)}
                      className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-dark-lighter text-electric-blue' : 'bg-gray-100 text-accent-red'}`}
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-dark-lighter text-red-400' : 'bg-gray-100 text-red-600'}`}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredBlogs.length === 0 && (
              <div className={`p-10 rounded-2xl text-center ${theme === 'dark' ? 'bg-dark-card text-gray-400' : 'bg-white text-gray-600'}`}>
                No blogs found.
              </div>
            )}
          </div>
        )}
      </main>

      <AnimatePresence>
        {showModal && (
          <Modal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            title={editingBlog ? 'Edit Blog' : 'Create Blog'}
            size="md"
          >
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Title *</label>
                <input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  placeholder="Blog title"
                />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Summary *</label>
                <textarea
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  rows={3}
                  className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  placeholder="Short summary"
                />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Content *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  placeholder="Full blog content"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Tags (comma separated)</label>
                  <input
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="automation, ai, n8n"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Read Time</label>
                  <input
                    value={formData.read_time}
                    onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="e.g., 8 min read"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Author</label>
                  <input
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="Author name"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Cover Image URL</label>
                  <div className="flex gap-2">
                    <input
                      value={formData.cover_image_url}
                      onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
                      className={`flex-1 px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                      placeholder="https://..."
                    />
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingImage}
                      className={`px-3 py-2 rounded-xl border text-sm font-semibold ${theme === 'dark' ? 'border-gray-700 text-gray-200' : 'border-gray-300 text-gray-800'}`}
                    >
                      {uploadingImage ? 'Uploading...' : <span className="inline-flex items-center gap-1"><FiUpload /> Upload</span>}
                    </button>
                  </div>
                  {formData.cover_image_url && (
                    <img
                      src={formData.cover_image_url}
                      alt="Cover preview"
                      className="mt-2 h-32 w-full object-cover rounded-lg"
                      onError={(e) => (e.target.style.display = 'none')}
                    />
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="w-5 h-5"
                />
                <span className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Published</span>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={() => setShowModal(false)}
                  className={`px-4 py-2 rounded-xl border font-semibold ${theme === 'dark' ? 'border-gray-700 text-gray-300' : 'border-gray-300 text-gray-800'}`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className={`px-4 py-2 rounded-xl font-semibold ${theme === 'dark' ? 'bg-electric-green text-black' : 'bg-accent-red text-white'}`}
                >
                  {editingBlog ? 'Update' : 'Create'}
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
      <Footer />
    </div>
  );
};

export default AdminBlogsManagement;

