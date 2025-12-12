import { useState, useEffect } from 'react';
import { Layers, Plus, Loader2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import AdminDialog, { ConfirmDialog } from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

const ICONS = ['💻','📄','🎓','📚','🎨','🎵','🛠️','📦','🧩','🎯','⚙️','🖼️','📝','🧾','📁'];

export default function AdminEcommerceCategories() {
  const { theme } = useTheme();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    isActive: true,
    sortOrder: 0,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminCategories();
      if (res.success && res.data) setCategories(res.data);
    } catch (error) {
      console.error('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      image: category.image || '',
      isActive: Boolean(category.isActive),
      sortOrder: category.sortOrder || 0,
    });
    setDialogOpen(true);
  };

  const handleDelete = (category) => {
    setDeletingCategory(category);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingCategory) return;
    try {
      await shopApi.deleteCategory(deletingCategory.id);
      await fetchCategories();
      setDeleteDialogOpen(false);
      setDeletingCategory(null);
    } catch (error) {
      console.error('Failed to delete category');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = {
        name: formData.name,
        description: formData.description || null,
        image: formData.image || null,
        isActive: formData.isActive,
        sortOrder: typeof formData.sortOrder === 'string' ? parseInt(formData.sortOrder) : formData.sortOrder,
      };
      if (editingCategory) {
        await shopApi.updateCategory(editingCategory.id, data);
      } else {
        await shopApi.createCategory(data);
      }
      await fetchCategories();
      closeDialog();
    } catch (error) {
      console.error('Failed to save category');
    } finally {
      setSaving(false);
    }
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '', image: '', isActive: true, sortOrder: 0 });
  };

  const columns = [
    {
      key: 'name',
      label: 'Category',
      render: (cat) => (
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            theme === 'dark' ? 'bg-slate-700' : 'bg-gray-100'
          }`}>
            {cat.image ? (
              /^(https?:\/\/|\/|data:)/i.test(cat.image) ? (
                <img src={cat.image} alt="" className="w-full h-full object-cover rounded-lg" />
              ) : (
                <div className="text-lg">{cat.image}</div>
              )
            ) : (
              <Layers className="w-5 h-5 text-gray-400" />
            )}
          </div>
          <div>
            <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{cat.name}</p>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{cat.slug}</p>
          </div>
        </div>
      ),
    },
    { key: 'sortOrder', label: 'Order' },
    {
      key: 'isActive',
      label: 'Status',
      render: (cat) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          cat.isActive ? 'bg-green-500/20 text-green-500' : 'bg-gray-500/20 text-gray-500'
        }`}>
          {cat.isActive ? 'Active' : 'Inactive'}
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
          : 'bg-gradient-to-r from-white via-indigo-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-indigo-50 text-indigo-700'
            }`}>
              Taxonomy
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Organized
            </div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Categories
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Structure products into clear, high-converting groups.
            </p>
          </div>
          <button
            onClick={() => setDialogOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium shadow-md ${
              isDark ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Plus className="w-5 h-5" />
            Add Category
          </button>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={categories}
          columns={columns}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No categories found"
        />
      </div>

      <AdminDialog
        isOpen={dialogOpen}
        onClose={closeDialog}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
        onSave={handleSave}
        saving={saving}
      >
        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Image URL
            </label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            />
            <p className={`mt-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Or choose an icon</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {ICONS.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setFormData({ ...formData, image: ic })}
                  className={`flex items-center justify-center w-10 h-10 rounded-md text-lg border ${
                    formData.image === ic
                      ? 'ring-2 ring-offset-1 ring-indigo-500'
                      : (isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-200 text-gray-900')
                  }`}
                  aria-label={`Choose icon ${ic}`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Sort Order
            </label>
            <input
              type="number"
              value={formData.sortOrder}
              onChange={(e) => setFormData({ ...formData, sortOrder: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="rounded"
            />
            <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Active</span>
          </label>
        </div>
      </AdminDialog>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeletingCategory(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Category"
        message={`Are you sure you want to delete "${deletingCategory?.name}"?`}
      />
    </div>
  );
}

