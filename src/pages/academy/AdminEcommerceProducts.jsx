import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Plus, Loader2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import AdminDialog, { ConfirmDialog } from '../../components/shop/AdminDialog';
import FileUpload from '../../components/shop/FileUpload';
import shopApi from '../../utils/shopApi';

export default function AdminEcommerceProducts() {
  const { theme } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    shortDescription: '',
    price: '',
    comparePrice: '',
    categoryId: '',
    stock: '',
    sku: '',
    featured: false,
    isActive: true,
  });
  const [images, setImages] = useState([]);
  const thumbInputRef = useRef(null);
  const [manualImageUrl, setManualImageUrl] = useState('');

  const handleThumbnailSelect = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    try {
      const res = await shopApi.uploadImage(file);
      const url = res?.url || res?.data?.url || null;
      if (url) {
        // put thumbnail at front
        setImages((prev) => [url, ...prev]);
      }
    } catch (err) {
      console.error('Thumbnail upload failed', err);
    } finally {
      // clear value so same file can be selected again if needed
      if (thumbInputRef.current) thumbInputRef.current.value = null;
    }
  };

  const handleAddManualUrl = () => {
    const url = (manualImageUrl || '').trim();
    if (!url) return;
    // basic URL validation
    try {
      const parsed = new URL(url, window.location.origin);
      setImages((prev) => [parsed.href, ...prev]);
      setManualImageUrl('');
    } catch (err) {
      console.error('Invalid URL');
      // optionally show a user-facing error
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [page]);

  useEffect(() => {
    if (searchParams.get('action') === 'new') {
      setDialogOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminProducts({ page, limit: 20 });
      if (res.success) {
        setProducts(res.data);
        setTotal(res.pagination?.total || res.data.length);
      }
    } catch (error) {
      console.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await shopApi.getAdminCategories();
      if (res.success && res.data) setCategories(res.data);
    } catch (error) {
      console.error('Failed to fetch categories');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      shortDescription: product.shortDescription || '',
      price: product.price || '',
      comparePrice: product.comparePrice || '',
      categoryId: product.categoryId || product.category?.id || '',
      stock: product.stock || '',
      sku: product.sku || '',
      featured: product.featured || false,
      isActive: product.isActive !== false,
    });
    setImages(product.images || []);
    setDialogOpen(true);
  };

  const handleDelete = (product) => {
    setDeletingProduct(product);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingProduct) return;
    try {
      await shopApi.deleteProduct(deletingProduct.id);
      await fetchProducts();
      setDeleteDialogOpen(false);
      setDeletingProduct(null);
    } catch (error) {
      console.error('Failed to delete product');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const formDataToSend = new FormData();
      // Append fields explicitly to control types
      if (formData.name) formDataToSend.append('name', formData.name);
      if (formData.description) formDataToSend.append('description', formData.description);
      if (formData.shortDescription) formDataToSend.append('shortDescription', formData.shortDescription);
      if (formData.price !== '' && formData.price !== null && formData.price !== undefined) formDataToSend.append('price', String(formData.price));
      if (formData.comparePrice !== '' && formData.comparePrice !== null && formData.comparePrice !== undefined) formDataToSend.append('comparePrice', String(formData.comparePrice));
      if (formData.categoryId) formDataToSend.append('categoryId', String(formData.categoryId));
      if (formData.stock !== '' && formData.stock !== null && formData.stock !== undefined) formDataToSend.append('stock', String(formData.stock));
      if (formData.sku) formDataToSend.append('sku', formData.sku);
      // Send booleans as '1' or '0'
      formDataToSend.append('featured', formData.featured ? '1' : '0');
      formDataToSend.append('isActive', formData.isActive ? '1' : '0');
      if (images.length > 0) {
        formDataToSend.append('images', JSON.stringify(images));
      }

      if (editingProduct) {
        await shopApi.updateProduct(editingProduct.id, formDataToSend);
      } else {
        await shopApi.createProduct(formDataToSend);
        setPage(1); // Reset to page 1 after creation to show newly created product
      }
      await fetchProducts();
      closeDialog();
    } catch (error) {
      console.error('Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      shortDescription: '',
      price: '',
      comparePrice: '',
      categoryId: '',
      stock: '',
      sku: '',
      featured: false,
      isActive: true,
    });
    setImages([]);
  };

  const columns = [
    { key: 'id', label: 'ID', width: '60px' },
    {
      key: 'thumbnail',
      label: 'Image',
      width: '80px',
      render: (product) => (
        <img
          src={product.thumbnail || '/placeholder-product.png'}
          alt={product.name}
          className="w-12 h-12 object-cover rounded-lg"
        />
      ),
    },
    { key: 'name', label: 'Name', width: '200px' },
    {
      key: 'price',
      label: 'Price',
      width: '100px',
      render: (product) => `$${parseFloat(product.price || 0).toFixed(2)}`,
    },
    {
      key: 'stock',
      label: 'Stock',
      width: '80px',
      render: (product) => (
        <span className={parseInt(product.stock || 0) > 0 ? 'text-green-500' : 'text-red-500'}>
          {product.stock || 0}
        </span>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      width: '100px',
      render: (product) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            product.isActive
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {product.isActive ? 'Active' : 'Inactive'}
        </span>
      ),
    },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8">
      {/* Hero / Header */}
      <div className={`relative overflow-hidden rounded-2xl p-6 border shadow-lg ${
        isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700'
          : 'bg-gradient-to-r from-white via-blue-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-6 -top-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-blue-50 text-blue-700'
            }`}>
              Catalog
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Live
            </div>
            <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Products
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Manage your product catalog, pricing, and visibility.
            </p>
          </div>
          <button
            onClick={() => setDialogOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all shadow-md ${
              isDark
                ? 'bg-emerald-500 text-slate-900 hover:bg-emerald-400'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={products}
          columns={columns}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No products found"
          pagination={{
            page,
            limit: 20,
            total,
            onPageChange: setPage,
          }}
        />
      </div>

      {/* Add/Edit Dialog */}
      <AdminDialog
        isOpen={dialogOpen}
        onClose={closeDialog}
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        onSave={handleSave}
        saving={saving}
        size="md"
      >
        <div className="space-y-4 max-h-[70vh] overflow-auto pr-2">
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Price *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
                required
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Stock
              </label>
              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
          </div>
          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Category
            </label>
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border ${
                isDark
                  ? 'bg-slate-700 border-slate-600 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Short Description
              </label>
              <input
                type="text"
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg border ${
                  isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Images
              </label>
              <div className="flex items-center gap-3 mb-2">
                <button
                  type="button"
                  onClick={() => thumbInputRef.current?.click()}
                  className={`px-3 py-1 rounded bg-gray-200 text-sm ${isDark ? 'bg-slate-700 text-gray-200' : 'bg-gray-100 text-gray-800'}`}
                >
                  Upload Thumbnail
                </button>
                <input
                  ref={thumbInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleThumbnailSelect}
                />
                <div className="text-xs text-gray-500">(also use drag & drop box below)</div>
              </div>
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Paste image URL here"
                    value={manualImageUrl}
                    onChange={(e) => setManualImageUrl(e.target.value)}
                    className={`flex-1 px-3 py-2 rounded border ${isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                  />
                  <button
                    type="button"
                    onClick={handleAddManualUrl}
                    className={`px-3 py-2 rounded bg-accent-blue text-white text-sm ${isDark ? 'bg-electric-green' : ''}`}
                  >
                    Use URL
                  </button>
                </div>
              <FileUpload
                onUpload={(urls) => setImages((prev) => [...prev, ...urls])}
                existingFiles={images}
                onRemove={(url) => setImages(images.filter((img) => img !== url))}
                multiple
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  SKU
                </label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Compare Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.comparePrice}
                  onChange={(e) => setFormData({ ...formData, comparePrice: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    isDark ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>
            </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4"
              />
              <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>Featured</span>
            </label>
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

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeletingProduct(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deletingProduct?.name}"?`}
      />
    </div>
  );
}

