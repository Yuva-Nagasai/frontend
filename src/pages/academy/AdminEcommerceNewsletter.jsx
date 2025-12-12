import { useState, useEffect } from 'react';
import { Mail, Trash2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import AdminTable from '../../components/shop/AdminTable';
import { ConfirmDialog } from '../../components/shop/AdminDialog';
import shopApi from '../../utils/shopApi';

export default function AdminEcommerceNewsletter() {
  const { theme } = useTheme();
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchSubscribers();
  }, [page]);

  const fetchSubscribers = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminNewsletterSubscribers({ page, limit: 20 });
      if (res.success) {
        setSubscribers(res.data);
        setTotal(res.pagination?.total || res.data.length);
      }
    } catch (error) {
      console.error('Failed to fetch subscribers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (item) => {
    setDeleting(item);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await shopApi.deleteNewsletterSubscriber(deleting.id);
      await fetchSubscribers();
      setDeleteDialogOpen(false);
      setDeleting(null);
    } catch (error) {
      console.error('Failed to delete');
    }
  };

  const columns = [
    {
      key: 'email',
      label: 'Email',
      render: (item) => (
        <div className="flex items-center gap-3">
          <Mail className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`} />
          <span className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {item.email}
          </span>
        </div>
      ),
    },
    {
      key: 'name',
      label: 'Name',
      render: (item) => item.name || '-',
    },
    {
      key: 'subscribedAt',
      label: 'Subscribed',
      render: (item) => {
        if (!item.subscribedAt) return '-';
        try {
          const date = new Date(item.subscribedAt);
          return isNaN(date.getTime()) ? '-' : date.toLocaleDateString();
        } catch {
          return '-';
        }
      },
    },
    {
      key: 'source',
      label: 'Source',
      render: (item) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          theme === 'dark' ? 'bg-slate-700 text-gray-300' : 'bg-gray-100 text-gray-700'
        }`}>
          {item.source || 'website'}
        </span>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (item) => (
        <button
          onClick={async () => {
            try {
              await shopApi.updateNewsletterSubscriber(item.id, { isActive: !item.isActive });
              await fetchSubscribers();
            } catch (error) {
              console.error('Failed to update status');
            }
          }}
          className={`px-2 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
            item.isActive 
              ? 'bg-green-500/20 text-green-500 hover:bg-green-500/30' 
              : 'bg-red-500/20 text-red-500 hover:bg-red-500/30'
          }`}
          title={`Click to ${item.isActive ? 'unsubscribe' : 'subscribe'}`}
        >
          {item.isActive ? 'Subscribed' : 'Unsubscribed'}
        </button>
      ),
    },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8">
      <div className={`relative overflow-hidden rounded-2xl p-6 border shadow-lg ${
        isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700'
          : 'bg-gradient-to-r from-white via-cyan-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -left-8 bottom-0 h-28 w-28 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="relative">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
            isDark ? 'bg-white/10 text-white' : 'bg-cyan-50 text-cyan-700'
          }`}>
            Growth
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Audience
          </div>
          <h2 className={`text-2xl font-bold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Newsletter Subscribers
          </h2>
          <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
            Manage your email list and engagement health.
          </p>
        </div>
      </div>

      <div className={`rounded-2xl border p-6 shadow-lg backdrop-blur ${
        isDark ? 'bg-slate-900/70 border-slate-700' : 'bg-white/90 border-gray-200'
      }`}>
        <AdminTable
          data={subscribers}
          columns={columns}
          loading={loading}
          onDelete={handleDelete}
          emptyMessage="No subscribers found"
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
        onConfirm={confirmDelete}
        title="Delete Subscriber"
        message={`Are you sure you want to remove "${deleting?.email}" from the newsletter?`}
      />
    </div>
  );
}

