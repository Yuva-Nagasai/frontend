import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI, uploadAPI } from '../../utils/api';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../../components/Modal';
import Footer from '../../components/Footer';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiUpload,
  FiSearch,
  FiArrowLeft,
  FiTag,
  FiCalendar,
  FiClock
} from 'react-icons/fi';

const iconOptions = [
  'Zap',
  'Code',
  'Bot',
  'Share2',
  'Webhook',
  'ShoppingCart',
  'Users',
  'Cloud',
  'Briefcase',
  'MapPin',
  'Video'
];

const typeOptions = ['Bootcamp', 'Workshop', 'Webinar'];

const AdminEventsManagement = () => {
  const { theme, toggleTheme } = useTheme();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [search, setSearch] = useState('');
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    event_type: 'Workshop',
    takeaway: '',
    description: '',
    event_date: '',
    format: 'Online',
    tags: '',
    icon_name: 'Zap',
    color: 'from-blue-500 to-cyan-500',
    cover_image_url: '',
    published: true
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await eventsAPI.getAllAdmin();
      setEvents(res.data.events || []);
    } catch (err) {
      console.error('Error fetching events:', err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (item = null) => {
    setEditing(item);
    if (item) {
      setFormData({
        title: item.title || '',
        event_type: item.event_type || 'Workshop',
        takeaway: item.takeaway || '',
        description: item.description || '',
        event_date: item.event_date || '',
        format: item.format || 'Online',
        tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
        icon_name: item.icon_name || 'Zap',
        color: item.color || 'from-blue-500 to-cyan-500',
        cover_image_url: item.cover_image_url || '',
        published: item.published ?? true
      });
    } else {
      setFormData({
        title: '',
        event_type: 'Workshop',
        takeaway: '',
        description: '',
        event_date: '',
        format: 'Online',
        tags: '',
        icon_name: 'Zap',
        color: 'from-blue-500 to-cyan-500',
        cover_image_url: '',
        published: true
      });
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.title.trim() || !formData.event_type.trim()) {
      alert('Title and Event Type are required.');
      return;
    }
    const payload = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : []
    };
    try {
      if (editing) {
        await eventsAPI.update(editing.id, payload);
      } else {
        await eventsAPI.create(payload);
      }
      setShowModal(false);
      setEditing(null);
      fetchData();
    } catch (err) {
      console.error('Save error:', err?.response?.data || err);
      alert(err?.response?.data?.error || 'Error saving event');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await eventsAPI.delete(id);
      setEvents(prev => prev.filter(i => i.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Error deleting event');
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
    } catch (err) {
      console.error('Upload error:', err);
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

  const filtered = events.filter((i) => {
    const q = search.toLowerCase();
    return (
      i.title?.toLowerCase().includes(q) ||
      i.event_type?.toLowerCase().includes(q) ||
      i.takeaway?.toLowerCase().includes(q)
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
              <h1 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Events Management</h1>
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
            <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Events</h2>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Create and manage events displayed on the academy site.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`relative ${theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'} border rounded-xl`}>
              <FiSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className={`pl-10 pr-4 py-2 rounded-xl bg-transparent focus:outline-none ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
              />
            </div>
            <button
              onClick={() => openModal(null)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ${theme === 'dark' ? 'bg-electric-green text-black' : 'bg-accent-red text-white'}`}
            >
              <FiPlus /> New Event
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
            {filtered.map((item) => (
              <div key={item.id} className={`rounded-2xl border p-5 space-y-3 ${theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                    <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{item.event_type}</p>
                  </div>
                  <span className={`text-xs font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  {item.takeaway || 'Details not specified'}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <FiCalendar /> {item.event_date || 'Date TBD'}
                  </div>
                  <div className="flex items-center gap-2">
                    <FiClock /> {item.format || 'Format'}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs">
                    <FiTag /> {item.tags ? (Array.isArray(item.tags) ? item.tags.join(', ') : item.tags) : 'Tags'}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openModal(item)}
                      className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-dark-lighter text-electric-blue' : 'bg-gray-100 text-accent-red'}`}
                    >
                      <FiEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-dark-lighter text-red-400' : 'bg-gray-100 text-red-600'}`}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className={`p-10 rounded-2xl text-center ${theme === 'dark' ? 'bg-dark-card text-gray-400' : 'bg-white text-gray-600'}`}>
                No events found.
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
            title={editing ? 'Edit Event' : 'Create Event'}
            size="md"
          >
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Title *</label>
                  <input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="Event title"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Type *</label>
                  <select
                    value={formData.event_type}
                    onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  >
                    {typeOptions.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Date</label>
                  <input
                    value={formData.event_date}
                    onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="e.g., Mar 15, 2026"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Format</label>
                  <input
                    value={formData.format}
                    onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="Online / In-person"
                  />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Takeaway / You’ll Learn</label>
                <input
                  value={formData.takeaway}
                  onChange={(e) => setFormData({ ...formData, takeaway: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  placeholder="Key learning outcome"
                />
              </div>
              <div>
                <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  placeholder="Event description"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Tags (comma separated)</label>
                  <input
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="automation, api"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Icon</label>
                  <select
                    value={formData.icon_name}
                    onChange={(e) => setFormData({ ...formData, icon_name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                  >
                    {iconOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Color (Tailwind gradient)</label>
                  <input
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${theme === 'dark' ? 'bg-dark-lighter border-gray-800 text-white' : 'bg-white border-gray-200 text-gray-900'}`}
                    placeholder="from-blue-500 to-cyan-500"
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
                      {uploadingImage ? 'Uploading...' : 'Upload'}
                    </button>
                  </div>
                  {formData.cover_image_url && (
                    <img
                      src={formData.cover_image_url}
                      alt="Cover preview"
                      className="mt-2 h-28 w-full object-cover rounded-lg"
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
                  {editing ? 'Update' : 'Create'}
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

export default AdminEventsManagement;

