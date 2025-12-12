import { useState, useEffect } from 'react';
import { Megaphone, Plus } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import AdminDialog, { ConfirmDialog } from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

export default function AdminEcommerceAnnouncements() {
  const { theme } = useTheme();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'info',
    targetUrl: '',
    isActive: true,
    priority: '0',
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminAnnouncements();
      if (res.success && res.data) setAnnouncements(res.data);
    } catch (error) {
      console.error('Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditing(item);
    setFormData({
      title: item.title,
      content: item.content,
      type: item.type,
      targetUrl: item.targetUrl || '',
      isActive: item.isActive,
      priority: item.priority?.toString() || '0',
    });
    setDialogOpen(true);
  };

  const handleDelete = (item) => {
    setDeleting(item);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await shopApi.deleteAnnouncement(deleting.id);
      await fetchAnnouncements();
      setDeleteDialogOpen(false);
      setDeleting(null);
    } catch (error) {
      console.error('Failed to delete');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = {
        title: formData.title,
        content: formData.content,
        type: formData.type,
        targetUrl: formData.targetUrl || undefined,
        isActive: formData.isActive,
        priority: parseInt(formData.priority) || 0,
      };
      if (editing) {
        await shopApi.updateAnnouncement(editing.id, data);
      } else {
        await shopApi.createAnnouncement(data);
      }
      await fetchAnnouncements();
      closeDialog();
    } catch (error) {
      console.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditing(null);
    setFormData({ title: '', content: '', type: 'info', targetUrl: '', isActive: true, priority: '0' });
  };

  const typeColors = {
    info: 'bg-blue-500/20 text-blue-500',
    warning: 'bg-yellow-500/20 text-yellow-500',
    success: 'bg-green-500/20 text-green-500',
    error: 'bg-red-500/20 text-red-500',
  };

  const columns = [
    {
      key: 'title',
      label: 'Announcement',
      render: (item) => (
        <div>
          <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {item.title}
          </p>
          <p className={`text-sm truncate max-w-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {item.content}
          </p>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Type',
      render: (item) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColors[item.type] || typeColors.info}`}>
          {item.type}
        </span>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (item) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          item.isActive ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'
        }`}>
          {item.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8">
      <div className={`relative overflow-hidden rounded-2xl p-6 border shadow-lg ${
        isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700'
          : 'bg-gradient-to-r from-white via-amber-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-amber-50 text-amber-700'
            }`}>
              Broadcast
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Live
            </div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Announcements
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Share updates, promos, and alerts with shoppers.
            </p>
          </div>
          <button
            onClick={() => setDialogOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium shadow-md ${
              isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Plus className="w-5 h-5" />
            New Announcement
          </button>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={announcements}
          columns={columns}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No announcements found"
        />
      </div>

      <AdminDialog
        isOpen={dialogOpen}
        onClose={closeDialog}
        title={editing ? 'Edit Announcement' : 'New Announcement'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Content *
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={4}
              className={`w-full px-4 py-2 rounded-lg border resize-none ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="success">Success</option>
              <option value="error">Error</option>
            </select>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Target URL
            </label>
            <input
              type="text"
              value={formData.targetUrl}
              onChange={(e) => setFormData({ ...formData, targetUrl: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
              placeholder="https://..."
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-4 h-4"
              />
              <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Active</span>
            </label>
          </div>
        </div>
      </AdminDialog>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeleting(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Announcement"
        message={`Are you sure you want to delete "${deleting?.title}"?`}
      />
    </div>
  );
}

