import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Package, Users, ShoppingCart, DollarSign, TrendingUp, BarChart3,
  ArrowUpRight, ArrowDownRight, Plus, Layers, Tag, Megaphone
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import shopApi from '../../utils/shopApi';

const AdminEcommerceDashboard = ({ onNavigate = () => {} }) => {
  const { theme } = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await shopApi.getAdminDashboard();
      if (res.success && res.data) {
        setStats(res.data);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { 
      label: 'Total Revenue', 
      value: `$${stats?.totalRevenue?.toFixed(2) || '0.00'}`, 
      icon: DollarSign, 
      color: 'from-green-500 to-emerald-500', 
      change: '+12%' 
    },
    { 
      label: 'Total Orders', 
      value: stats?.totalOrders || 0, 
      icon: ShoppingCart, 
      color: 'from-blue-500 to-cyan-500', 
      change: '+8%' 
    },
    { 
      label: 'Products', 
      value: stats?.totalProducts || 0, 
      icon: Package, 
      color: 'from-purple-500 to-violet-500', 
      change: '+5' 
    },
    { 
      label: 'Customers', 
      value: stats?.totalUsers || 0, 
      icon: Users, 
      color: 'from-orange-500 to-amber-500', 
      change: '+15' 
    },
  ];

  const quickActions = [
    { label: 'Add Product', view: 'ecommerce-products', icon: Package },
    { label: 'Add Category', view: 'ecommerce-categories', icon: Layers },
    { label: 'Create Deal', view: 'ecommerce-deals', icon: Tag },
    { label: 'New Announcement', view: 'ecommerce-announcements', icon: Megaphone },
  ];

  const isDark = theme === 'dark';

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className={`relative overflow-hidden rounded-2xl p-6 border shadow-lg ${
        isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-700'
          : 'bg-gradient-to-r from-white via-sky-50 to-white border-gray-200'
      }`}>
        <div className="absolute -right-12 -top-10 h-32 w-32 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
              isDark ? 'bg-white/10 text-white' : 'bg-sky-50 text-sky-700'
            }`}>
              E-commerce Suite
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Live
            </div>
            <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              E-commerce Dashboard
            </h2>
            <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>
              Track revenue, orders, and product performance at a glance.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className={`px-3 py-1 text-xs rounded-full ${
                isDark ? 'bg-white/10 text-white' : 'bg-white text-gray-700 shadow-sm'
              }`}>Realtime insights</span>
              <span className={`px-3 py-1 text-xs rounded-full ${
                isDark ? 'bg-emerald-500/20 text-emerald-100' : 'bg-emerald-50 text-emerald-700'
              }`}>Admin view</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={() => onNavigate(action.view)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all shadow-md ${
                  isDark
                    ? 'bg-slate-800 text-gray-200 hover:bg-slate-700 border border-slate-700'
                    : 'bg-white text-gray-800 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <Plus className="w-4 h-4" />
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-2xl shadow-lg ${
              isDark ? 'bg-slate-900/80 border border-slate-700' : 'bg-white/95 border border-gray-200 backdrop-blur'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
              }`}>
                {stat.change.startsWith('+') ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <p className={`text-2xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {loading ? '...' : stat.value}
            </p>
            <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`lg:col-span-3 p-6 rounded-2xl ${
          isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Login Analytics
            </h3>
            <BarChart3 className={isDark ? 'text-gray-400' : 'text-gray-500'} />
          </div>

          {stats?.loginAnalytics && stats.loginAnalytics.length > 0 ? (
            <div className="h-64 flex items-end gap-2">
              {stats.loginAnalytics.slice(-14).map((day) => {
                const maxCount = Math.max(...stats.loginAnalytics.map(d => d.count));
                const height = maxCount > 0 ? (day.count / maxCount) * 100 : 0;
                return (
                  <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                    <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {day.count}
                    </span>
                    <div
                      className={`w-full rounded-t-lg transition-all ${
                        isDark
                          ? 'bg-gradient-to-t from-blue-500 to-green-500'
                          : 'bg-gradient-to-t from-red-500 to-blue-500'
                      }`}
                      style={{ height: `${Math.max(height, 5)}%` }}
                    />
                    <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {new Date(day.date).getDate()}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className={`h-64 flex items-center justify-center ${
              isDark ? 'text-gray-500' : 'text-gray-400'
            }`}>
              No login data available
            </div>
          )}
        </div>

      </div>

      {/* Recent Orders and Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={`p-6 rounded-2xl ${
          isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Recent Orders
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('ecommerce-orders')}
              className={`text-sm font-medium ${
                isDark ? 'text-green-400' : 'text-blue-600'
              }`}
            >
              View All
            </button>
          </div>

          {stats?.recentOrders && stats.recentOrders.length > 0 ? (
            <div className="space-y-3">
              {stats.recentOrders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className={`flex items-center justify-between p-3 rounded-xl ${
                    isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                  }`}
                >
                  <div>
                    <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      #{order.orderNumber}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`font-medium ${
                    isDark ? 'text-green-400' : 'text-blue-600'
                  }`}>
                    ${parseFloat(order.total).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>
              No recent orders
            </p>
          )}
        </div>

        <div className={`p-6 rounded-2xl ${
          isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Top Products
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('ecommerce-products')}
              className={`text-sm font-medium ${
                isDark ? 'text-green-400' : 'text-blue-600'
              }`}
            >
              View All
            </button>
          </div>

          {stats?.topProducts && stats.topProducts.length > 0 ? (
            <div className="space-y-3">
              {stats.topProducts.slice(0, 5).map((product) => (
                <div
                  key={product.id}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    isDark ? 'bg-slate-700/50' : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isDark ? 'bg-slate-600' : 'bg-gray-200'
                  }`}>
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt="" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <Package className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {product.name}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      ${parseFloat(product.price).toFixed(2)}
                    </p>
                  </div>
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {product.totalReviews} sales
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>
              No product data available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEcommerceDashboard;

