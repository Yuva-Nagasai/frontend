import { useEffect, useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useTheme } from '../../context/ThemeContext';
import { ShoppingCart, Trash2, ArrowRight, Briefcase, X } from 'lucide-react';

type CartAddOn = { name: string; price: string; desc?: string };
type CartItem = {
  serviceId: string;
  title: string;
  plan: { tier: string; price: string };
  addOns: CartAddOn[];
  totalRange: { min: number; max: number };
};

const parsePriceRange = (price: string) => {
  const numbers = price.match(/[\d,]+/g)?.map((n) => Number(n.replace(/,/g, ''))) || [];
  if (!numbers.length) return { min: 0, max: 0 };
  if (numbers.length === 1) return { min: numbers[0], max: numbers[0] };
  return { min: Math.min(...numbers), max: Math.max(...numbers) };
};

const formatRange = (min: number, max: number) => {
  if (min === 0 && max === 0) return '—';
  const fmt = (v: number) => `₹${v.toLocaleString('en-IN')}`;
  return min === max ? fmt(min) : `${fmt(min)} – ${fmt(max)}`;
};

const ServiceCartPage = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>([]);

  const loadCart = () => {
    try {
      const raw = localStorage.getItem('service_cart');
      const parsed = raw ? JSON.parse(raw) : [];
      setItems(Array.isArray(parsed) ? parsed : []);
    } catch {
      setItems([]);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const totalRange = useMemo(() => {
    const sum = items.reduce(
      (acc, item) => {
        acc.min += item.totalRange?.min ?? 0;
        acc.max += item.totalRange?.max ?? 0;
        return acc;
      },
      { min: 0, max: 0 }
    );
    return sum;
  }, [items]);

  const removeItem = (serviceId: string) => {
    const next = items.filter((i) => i.serviceId !== serviceId);
    localStorage.setItem('service_cart', JSON.stringify(next));
    setItems(next);
    window.dispatchEvent(new Event('storage'));
  };

  const clearCart = () => {
    localStorage.removeItem('service_cart');
    setItems([]);
    window.dispatchEvent(new Event('storage'));
  };

  if (items.length === 0) {
    return (
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
        <Header />
        
        <div className="container mx-auto px-4 lg:px-6 pt-44 pb-16">
          <div
            className={`max-w-md mx-auto text-center py-16 rounded-2xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-electric-blue/15 to-electric-green/15 border border-electric-blue/30'
                : 'bg-gradient-to-br from-accent-red/10 to-accent-blue/10 border border-accent-red/30'
            }`}
          >
            <ShoppingCart
              className={`w-20 h-20 mx-auto mb-6 ${
                theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
              }`}
            />
            <h2
              className={`text-2xl font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}
            >
              Your Service Cart is Empty
            </h2>
            <p
              className={`mb-8 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              Looks like you haven't added any service plans to your cart yet.
            </p>
            <Link
              to="/services"
              className={`relative group overflow-hidden inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-electric-blue to-electric-green text-black'
                  : 'bg-gradient-to-r from-accent-red to-accent-blue text-white'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Browse Services
              </span>
              <div
                className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-electric-green to-electric-blue'
                    : 'bg-gradient-to-r from-accent-blue to-accent-red'
                }`}
              />
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <Header />
      
      <div className="container mx-auto px-4 lg:px-6 pt-28 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h1 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Service Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
          </h1>
          <button
            onClick={clearCart}
            className={`text-sm font-medium ${
              theme === 'dark' ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
            }`}
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.serviceId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex gap-4 p-4 rounded-2xl ${
                  theme === 'dark'
                    ? 'bg-dark-card border border-electric-blue/20'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden flex items-center justify-center ${
                  theme === 'dark' ? 'bg-electric-blue/10' : 'bg-accent-red/10'
                }`}>
                  <Briefcase className={`w-12 h-12 ${
                    theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                  }`} />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className={`font-semibold text-lg mb-1 ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm mb-2 ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        Plan: {item.plan.tier} — {item.plan.price}
                      </p>
                      {item.addOns.length > 0 && (
                        <div className={`text-sm ${
                          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          <span className="font-medium">Add-Ons:</span>
                          <ul className="list-disc list-inside ml-2 mt-1">
                            {item.addOns.map((addon, idx) => (
                              <li key={idx}>{addon.name} — {addon.price}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.serviceId)}
                      className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
                        theme === 'dark'
                          ? 'hover:bg-dark-lighter text-gray-400 hover:text-red-400'
                          : 'hover:bg-gray-100 text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className={`text-lg font-bold ${
                      theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                    }`}>
                      {formatRange(item.totalRange.min, item.totalRange.max)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className={`sticky top-24 rounded-2xl p-6 ${
              theme === 'dark'
                ? 'bg-dark-card border border-electric-blue/20'
                : 'bg-white border border-gray-200'
            }`}>
              <h2 className={`text-xl font-bold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Order Summary
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    Subtotal ({items.length} {items.length === 1 ? 'service' : 'services'})
                  </span>
                  <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>
                    {formatRange(totalRange.min, totalRange.max)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    Consultation
                  </span>
                  <span className="text-green-500">
                    Included
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    Support
                  </span>
                  <span className="text-green-500">
                    Lifetime
                  </span>
                </div>
              </div>
              
              <div className={`border-t pt-4 mb-6 ${
                theme === 'dark' ? 'border-electric-blue/20' : 'border-gray-200'
              }`}>
                <div className="flex justify-between">
                  <span className={`text-lg font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Total
                  </span>
                  <span className={`text-lg font-bold ${
                    theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                  }`}>
                    {formatRange(totalRange.min, totalRange.max)}
                  </span>
                </div>
              </div>
              
              <button
                onClick={() => navigate('/contact')}
                className={`flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl font-semibold transition-all ${
                  theme === 'dark'
                    ? 'bg-electric-green text-black hover:bg-electric-green/90'
                    : 'bg-accent-red text-white hover:bg-accent-red/90'
                }`}
              >
                Proceed to Contact
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <Link
                to="/services"
                className={`flex items-center justify-center gap-2 w-full mt-3 px-6 py-3 rounded-xl font-medium transition-colors ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Continue Shopping
              </Link>
              
              <p className={`text-center text-sm mt-4 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                All service plans include consultation and lifetime support
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ServiceCartPage;
