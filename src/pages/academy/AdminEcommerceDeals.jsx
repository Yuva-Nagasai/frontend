import { useState, useEffect } from 'react';
import { Tag, Plus } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import AdminDialog, { ConfirmDialog } from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

export default function AdminEcommerceDeals() {
  const { theme } = useTheme();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [deletingDeal, setDeletingDeal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountType: 'percentage',
    discountValue: '',
    startDate: '',
    endDate: '',
    bannerImage: '',
    isActive: true,
    priority: '0',
  });

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminDeals();
      if (res.success && res.data) setDeals(res.data);
    } catch (error) {
      console.error('Failed to fetch deals');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (deal) => {
    setEditingDeal(deal);
    setFormData({
      title: deal.title,
      description: deal.description || '',
      discountType: deal.discountType || 'percentage',
      discountValue: deal.discountValue?.toString() || '',
      startDate: deal.startDate ? new Date(deal.startDate).toISOString().slice(0, 16) : '',
      endDate: deal.endDate ? new Date(deal.endDate).toISOString().slice(0, 16) : '',
      bannerImage: deal.bannerImage || '',
      isActive: deal.isActive,
      priority: deal.priority?.toString() || '0',
    });
    setDialogOpen(true);
  };

  const handleDelete = (deal) => {
    setDeletingDeal(deal);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingDeal) return;
    try {
      await shopApi.deleteDeal(deletingDeal.id);
      await fetchDeals();
      setDeleteDialogOpen(false);
      setDeletingDeal(null);
    } catch (error) {
      console.error('Failed to delete deal');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = {
        title: formData.title,
        description: formData.description || undefined,
        discountType: formData.discountType,
        discountValue: parseFloat(formData.discountValue),
        startDate: formData.startDate,
        endDate: formData.endDate,
        bannerImage: formData.bannerImage || undefined,
        isActive: formData.isActive,
        priority: parseInt(formData.priority) || 0,
      };
      if (editingDeal) {
        await shopApi.updateDeal(editingDeal.id, data);
      } else {
        await shopApi.createDeal(data);
      }
      await fetchDeals();
      closeDialog();
    } catch (error) {
      console.error('Failed to save deal');
    } finally {
      setSaving(false);
    }
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingDeal(null);
    setFormData({
      title: '',
      description: '',
      discountType: 'percentage',
      discountValue: '',
      startDate: '',
      endDate: '',
      bannerImage: '',
      isActive: true,
      priority: '0',
    });
  };

  const columns = [
    {
      key: 'title',
      label: 'Deal',
      render: (deal) => (
        <div>
          <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {deal.title}
          </p>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {deal.discountValue}% off
          </p>
        </div>
      ),
    },
    {
      key: 'startDate',
      label: 'Period',
      render: (deal) => (
        <div className="text-sm">
          <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
            {new Date(deal.startDate).toLocaleDateString()}
          </p>
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
            to {new Date(deal.endDate).toLocaleDateString()}
          </p>
        </div>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (deal) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          deal.isActive ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'
        }`}>
          {deal.isActive ? 'Active' : 'Inactive'}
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
          : 'bg-gradient-to-r from-white via-pink-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-pink-400/20 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-pink-50 text-pink-700'
            }`}>
              Promotions
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Active
            </div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Deals
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Launch and monitor promotional campaigns effortlessly.
            </p>
          </div>
          <button
            onClick={() => setDialogOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium shadow-md ${
              isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Plus className="w-5 h-5" />
            Create Deal
          </button>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={deals}
          columns={columns}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No deals found"
        />
      </div>

      <AdminDialog
        isOpen={dialogOpen}
        onClose={closeDialog}
        title={editingDeal ? 'Edit Deal' : 'Create Deal'}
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
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className={`w-full px-4 py-2 rounded-lg border resize-none ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Discount Type
              </label>
              <select
                value={formData.discountType}
                onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="percentage">Percentage</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Discount Value *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.discountValue}
                onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Start Date *
              </label>
              <input
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                End Date *
              </label>
              <input
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Banner Image URL
            </label>
            <input
              type="text"
              value={formData.bannerImage}
              onChange={(e) => setFormData({ ...formData, bannerImage: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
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
          setDeletingDeal(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Deal"
        message={`Are you sure you want to delete "${deletingDeal?.title}"?`}
      />
    </div>
  );
}

