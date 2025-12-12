import { useState, useEffect } from 'react';
import { Star, Check, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import { ConfirmDialog } from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

export default function AdminEcommerceReviews() {
  const { theme } = useTheme();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [filter, setFilter] = useState('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, [page, filter]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 20 };
      if (filter === 'pending') params.approved = false;
      if (filter === 'approved') params.approved = true;
      const res = await shopApi.getAdminReviews(params);
      if (res.success) {
        setReviews(res.data);
        setTotal(res.pagination?.total || res.data.length);
      }
    } catch (error) {
      console.error('Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (review) => {
    try {
      await shopApi.approveReview(review.id);
      await fetchReviews();
    } catch (error) {
      console.error('Failed to approve');
    }
  };

  const handleReject = (review) => {
    setDeleting(review);
    setDeleteDialogOpen(true);
  };

  const confirmReject = async () => {
    if (!deleting) return;
    try {
      await shopApi.rejectReview(deleting.id);
      await fetchReviews();
      setDeleteDialogOpen(false);
      setDeleting(null);
    } catch (error) {
      console.error('Failed to reject');
    }
  };

  const columns = [
    {
      key: 'productName',
      label: 'Product',
      render: (item) => (
        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
          {item.productName || `Product #${item.productId}`}
        </span>
      ),
    },
    {
      key: 'rating',
      label: 'Rating',
      render: (item) => (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < item.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
      ),
    },
    {
      key: 'comment',
      label: 'Review',
      render: (item) => (
        <div className="max-w-xs">
          {item.title && (
            <p className={`font-medium mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {item.title}
            </p>
          )}
          <p className={`text-sm truncate ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            {item.comment}
          </p>
        </div>
      ),
    },
    {
      key: 'userName',
      label: 'User',
      render: (item) => (
        <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
          {item.userName || item.user_name || 'Anonymous'}
        </span>
      ),
    },
    {
      key: 'verified',
      label: 'Status',
      render: (item) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          item.verified
            ? 'bg-green-500/20 text-green-500'
            : 'bg-yellow-500/20 text-yellow-500'
        }`}>
          {item.verified ? 'Verified' : 'Pending'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (item) => (
        <div className="flex items-center gap-2">
          {!item.verified && (
            <button
              onClick={() => handleApprove(item)}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'text-green-400 hover:bg-green-500/20'
                  : 'text-green-600 hover:bg-green-100'
              }`}
              title="Approve"
            >
              <Check className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => handleReject(item)}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'text-red-400 hover:bg-red-500/20'
                : 'text-red-600 hover:bg-red-100'
            }`}
            title="Reject"
          >
            <X className="w-4 h-4" />
          </button>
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
          : 'bg-gradient-to-r from-white via-yellow-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-yellow-300/25 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-yellow-50 text-yellow-700'
            }`}>
              Moderation
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Quality
            </div>
            <h2 className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Reviews
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Moderate feedback and keep trust high.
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
              <option value="all">All Reviews</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={reviews}
          columns={columns}
          loading={loading}
          emptyMessage="No reviews found"
          pagination={{
            page,
            limit: 20,
            total,
            onPageChange: setPage,
          }}
        />
      </div>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setDeleting(null);
        }}
        onConfirm={confirmReject}
        title="Reject Review"
        message={`Are you sure you want to reject this review?`}
      />
    </div>
  );
}

