import { useState, useEffect } from 'react';
import { Package, Eye } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import AdminDialog from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'completed', label: 'Completed' },
];

export default function AdminEcommerceProductRequests() {
  const { theme } = useTheme();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ status: '', adminNotes: '' });
  const [viewRequest, setViewRequest] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, [page, filter]);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (filter !== 'all') params.status = filter;
      const res = await shopApi.getAdminProductRequests(params);
      if (res.success) {
        setRequests(res.data);
        setTotal(res.pagination?.total || res.data.length);
      }
    } catch (error) {
      console.error('Failed to fetch requests');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (request) => {
    setEditingId(request.id);
    setEditForm({
      status: request.status,
      adminNotes: request.adminNotes || '',
    });
  };

  const handleSave = async () => {
    if (!editingId) return;
    setSaving(true);
    try {
      await shopApi.updateProductRequest(editingId, editForm);
      await fetchRequests();
      setEditingId(null);
    } catch (error) {
      console.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  const handleView = (request) => {
    setViewRequest(request);
    setViewDialogOpen(true);
  };

  const columns = [
    {
      key: 'name',
      label: 'Customer',
      render: (request) => (
        <div>
          <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {request.name}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {request.email}
          </p>
        </div>
      ),
    },
    {
      key: 'productName',
      label: 'Product Requested',
      render: (request) => (
        <p className={`truncate max-w-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
          {request.productName}
        </p>
      ),
    },
    {
      key: 'category',
      label: 'Category',
      render: (request) => request.category || '-',
    },
    {
      key: 'budget',
      label: 'Budget',
      render: (request) => request.budget ? `$${parseFloat(request.budget).toFixed(2)}` : '-',
    },
    {
      key: 'status',
      label: 'Status',
      render: (request) => {
        if (editingId === request.id) {
          return (
            <select
              value={editForm.status}
              onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
              className={`px-2 py-1 rounded text-sm ${
                theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-gray-100 text-gray-900'
              }`}
            >
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          );
        }
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            request.status === 'approved' ? 'bg-green-500/20 text-green-500' :
            request.status === 'rejected' ? 'bg-red-500/20 text-red-500' :
            request.status === 'completed' ? 'bg-blue-500/20 text-blue-500' :
            'bg-yellow-500/20 text-yellow-500'
          }`}>
            {request.status}
          </span>
        );
      },
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (request) => new Date(request.createdAt).toLocaleDateString(),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (request) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleView(request)}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'text-gray-400 hover:bg-slate-700 hover:text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
          {editingId === request.id ? (
            <>
              <button
                onClick={handleSave}
                disabled={saving}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  theme === 'dark'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Save
              </button>
              <button
                onClick={() => setEditingId(null)}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  theme === 'dark'
                    ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => handleEdit(request)}
              className={`px-3 py-1 rounded text-sm font-medium ${
                theme === 'dark'
                  ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Edit
            </button>
          )}
        </div>
      ),
    },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8">
      <div className={`relative overflow-hidden rounded-2xl p-6 border shadow-lg ${
        isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700'
          : 'bg-gradient-to-r from-white via-emerald-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-teal-400/15 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-emerald-50 text-emerald-700'
            }`}>
              Voice of Customer
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Pipeline
            </div>
            <h2 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Product Requests
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Capture demand signals and act on high-value requests.
            </p>
          </div>
          <div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className={`px-4 py-2 rounded-lg border shadow-sm ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="all">All Status</option>
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={requests}
          columns={columns}
          loading={loading}
          emptyMessage="No product requests found"
          pagination={{
            page,
            limit: 20,
            total,
            onPageChange: setPage,
          }}
        />
      </div>

      {/* View Request Dialog */}
      {viewRequest && (
        <AdminDialog
          isOpen={viewDialogOpen}
          onClose={() => {
            setViewDialogOpen(false);
            setViewRequest(null);
          }}
          title="Product Request Details"
        >
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Customer
              </label>
              <p className={isDark ? 'text-white' : 'text-gray-900'}>{viewRequest.name}</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {viewRequest.email}
              </p>
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Product Name
              </label>
              <p className={isDark ? 'text-white' : 'text-gray-900'}>{viewRequest.productName}</p>
            </div>
            {viewRequest.category && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Category
                </label>
                <p className={isDark ? 'text-white' : 'text-gray-900'}>{viewRequest.category}</p>
              </div>
            )}
            {viewRequest.budget && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Budget
                </label>
                <p className={isDark ? 'text-white' : 'text-gray-900'}>
                  ${parseFloat(viewRequest.budget).toFixed(2)}
                </p>
              </div>
            )}
            {viewRequest.description && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Description
                </label>
                <p className={isDark ? 'text-white' : 'text-gray-900'}>{viewRequest.description}</p>
              </div>
            )}
            <div>
              <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                Status
              </label>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                viewRequest.status === 'approved' ? 'bg-green-500/20 text-green-500' :
                viewRequest.status === 'rejected' ? 'bg-red-500/20 text-red-500' :
                viewRequest.status === 'completed' ? 'bg-blue-500/20 text-blue-500' :
                'bg-yellow-500/20 text-yellow-500'
              }`}>
                {viewRequest.status}
              </span>
            </div>
            {viewRequest.adminNotes && (
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Admin Notes
                </label>
                <p className={isDark ? 'text-white' : 'text-gray-900'}>{viewRequest.adminNotes}</p>
              </div>
            )}
          </div>
        </AdminDialog>
      )}
    </div>
  );
}

