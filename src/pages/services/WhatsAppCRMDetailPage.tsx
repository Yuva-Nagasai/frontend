import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useWebsiteAuth } from '../../contexts/WebsiteAuthContext';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getServiceBySlug, getServiceByNumber } from '../../data/serviceDetail';
import {
  MessageSquare,
  Users,
  Tag,
  Megaphone,
  UserCircle,
  BarChart3,
  FileText,
  Code,
  Brain,
  CheckCircle,
  ChevronDown,
  Clock,
  Shield,
  Zap,
  TrendingUp,
  Target,
  Rocket,
  Sparkles,
  Bot,
  Workflow,
  Database,
  Cloud,
  Check,
  Settings,
  Eye,
  Plus,
} from 'lucide-react';

type DetailProps = {
  serviceSlug?: string;
  serviceNumber?: number;
};

const WhatsAppCRMDetailPage = ({ serviceSlug, serviceNumber }: DetailProps) => {
  const { theme } = useTheme();
  const { user } = useWebsiteAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams<{ slug?: string; serviceId?: string }>();
  const slugParam = params.slug || params.serviceId;
  const numberFromId = slugParam ? Number(slugParam.match(/\d+/)?.[0]) || undefined : undefined;
  const targetSlug = serviceSlug || slugParam;
  const targetNumber = serviceNumber || numberFromId;
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  // Parallax effects - using useScroll with target ref
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const serviceData =
    (targetSlug && getServiceBySlug(targetSlug)) ||
    (targetNumber && getServiceByNumber(targetNumber)) ||
    getServiceBySlug('whatsapp-crm-system') ||
    getServiceByNumber(1);

  const iconMap: Record<string, any> = {
    MessageSquare,
    Target,
    TrendingUp,
    Users,
    Tag,
    Megaphone,
    UserCircle,
    BarChart3,
    FileText,
    Code,
    Workflow,
    Settings,
    Shield,
    Zap,
    Rocket,
    Eye,
    Database,
    Cloud,
    Brain,
    Sparkles,
    Bot,
    Clock,
    Plus,
  };

  const [expandedAdvanced, setExpandedAdvanced] = useState(false);
  const [techTab, setTechTab] = useState<'software' | 'aiTech' | 'aiSaas' | 'aiFeatures' | 'itServices' | 'digitalMarketing'>('software');

  if (!serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Service not found.</p>
      </div>
    );
  }

  const technologyContent: Record<typeof techTab, { title: string; items: string[] }> = {
    software: {
      title: `Software Technologies for ${serviceData.title}`,
      items: [
        'Frontend: React.js, TypeScript, Tailwind CSS',
        'Backend: Node.js, Express.js',
        'Database: PostgreSQL / MySQL with Redis cache',
        'APIs & Real-time: REST, Webhooks; optional gRPC, Kafka/RabbitMQ',
        'DevOps: Docker, CI/CD, optional Kubernetes',
        'Cloud: AWS / Azure / GCP, CDN/edge cache',
        'Security: JWT auth, HTTPS/TLS, OWASP hardening',
        'Observability: Logging, metrics, alerts',
        'Integrations: Webhooks + third-party APIs',
        'Testing: Unit + integration coverage',
      ],
    },
    aiTech: {
      title: `AI Technologies powering ${serviceData.title}`,
      items: [
        'LLMs (OpenAI/OSS) for smart replies and summarization',
        'Intent & NER models for routing and tagging',
        'Sentiment and spam detection',
        'Vector search for FAQ retrieval',
        'Gradient boosting / tree models for scoring',
        'Time-series for forecasting and reminders',
        'Speech-to-text for voice/IVR flows',
        'Safety filters + monitoring',
      ],
    },
    aiSaas: {
      title: `AI SaaS Features  (${serviceData.category})`,
      items: serviceData.aiSaasFeatures,
    },
    aiFeatures: {
      title: `AI UX Website Features (${serviceData.category})`,
      items: serviceData.aiUxFeatures,
    },
    itServices: {
      title: `Service position #${serviceData.number} (${serviceData.category})`,
      items: [
        `Service #: ${serviceData.number} — ${serviceData.title}`,
        `Category range auto-mapped for AI/UX/Marketing feature packs`,
        'Includes automation, analytics, and integration readiness',
        'Generated from attached services master list',
      ],
    },
    digitalMarketing: {
      title: `Digital Marketing Features (${serviceData.category})`,
      items: serviceData.digitalMarketingFeatures,
    },
  };

  const dmPricing = serviceData.digitalMarketingPricing || [];
  const dmAddOns = serviceData.digitalMarketingAddOns || [];
  const aiPricing = serviceData.aiMarketingPricing || [];
  const aiAddOns = serviceData.aiMarketingAddOns || [];
  const allAddOns = [...dmAddOns, ...aiAddOns];

  // Load existing cart state for this service
  const loadCartState = () => {
    if (!user) return { plan: null, addOns: {} };
    const existing = JSON.parse(localStorage.getItem('service_cart') || '[]');
    const item = existing.find((i: any) => i.serviceId === serviceData.id);
    if (item) {
      const addOnsMap: Record<string, boolean> = {};
      (item.addOns || []).forEach((a: any) => {
        addOnsMap[a.name] = true;
      });
      return { plan: item.plan || null, addOns: addOnsMap };
    }
    return { plan: null, addOns: {} };
  };

  const [selectedPlan, setSelectedPlan] = useState<{ tier: string; price: string } | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, boolean>>({});

  // Initialize from cart on mount
  useEffect(() => {
    const { plan, addOns } = loadCartState();
    if (plan) setSelectedPlan(plan);
    if (Object.keys(addOns).length > 0) setSelectedAddOns(addOns);
  }, [user, serviceData.id]);

  const ensureAuth = () => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return false;
    }
    return true;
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

  const computeTotals = () => {
    let min = 0;
    let max = 0;
    if (selectedPlan) {
      const { min: pMin, max: pMax } = parsePriceRange(selectedPlan.price);
      min += pMin;
      max += pMax;
    }
    allAddOns.forEach((addOn) => {
      if (selectedAddOns[addOn.name]) {
        const { min: aMin, max: aMax } = parsePriceRange(addOn.price);
        min += aMin;
        max += aMax;
      }
    });
    return { min, max };
  };

  const totals = computeTotals();

  const updateCart = () => {
    if (!user || !selectedPlan) return;
    const chosenAddOns = allAddOns.filter((a) => selectedAddOns[a.name]);
    const currentTotals = computeTotals();
    const cartItem = {
      serviceId: serviceData.id,
      serviceNumber: serviceData.number,
      serviceSlug: serviceData.id,
      title: serviceData.title,
      plan: selectedPlan,
      addOns: chosenAddOns,
      totalRange: currentTotals,
    };
    const existing = JSON.parse(localStorage.getItem('service_cart') || '[]');
    const filtered = existing.filter((i: any) => i.serviceId !== serviceData.id);
    const next = [...filtered, cartItem];
    localStorage.setItem('service_cart', JSON.stringify(next));
    window.dispatchEvent(new Event('storage'));
  };

  // Update cart whenever plan or add-ons change (only when user is logged in)
  useEffect(() => {
    if (user && selectedPlan) {
      updateCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlan?.tier, selectedPlan?.price, JSON.stringify(selectedAddOns), user, serviceData.id]);

  const handlePlanSelect = (tier: string, price: string, type: 'Digital' | 'AI' = 'Digital') => {
    if (!ensureAuth()) return;
    const planKey = `${tier} (${type})`;
    setSelectedPlan({ tier: planKey, price });
  };

  const handleAddOnToggle = (addOnName: string) => {
    if (!ensureAuth()) return;
    setSelectedAddOns((prev) => ({
      ...prev,
      [addOnName]: !prev[addOnName],
    }));
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
      <Header />

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={serviceData.heroImage}
            alt={serviceData.title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${serviceData.gradient} opacity-90`} />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={heroInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white/20 backdrop-blur-lg mb-8"
            >
              <MessageSquare className="w-12 h-12 text-white" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 font-orbitron"
            >
              {serviceData.title}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
            >
              {serviceData.tagline}
            </motion.p>

            {/* Target Audience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-3 mb-10"
            >
              <span className="text-white/80 text-sm">Ideal for:</span>
              {serviceData.targetAudience.map((audience, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm font-medium"
                >
                  {audience}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-full font-semibold text-lg bg-gradient-to-r ${serviceData.gradient} text-white shadow-2xl hover:shadow-3xl transition-all`}
              >
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full font-semibold text-lg text-white border-2 border-white/30 hover:bg-white/10 transition-all"
              >
                Request Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-white/60" />
          </motion.div>
        </div>
      </motion.section>

      {/* Quick Stats Bar */}
      <section className={`py-8 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {serviceData.stats.map((stat, idx) => {
              const Icon = iconMap[stat.icon] || Sparkles;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`text-center p-6 rounded-xl ${
                    theme === 'dark' ? 'bg-dark-card border border-gray-800' : 'bg-white shadow-md'
                  }`}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${serviceData.gradient} mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`text-4xl font-bold mb-6 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
            >
              About {serviceData.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`text-lg mb-8 text-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
            >
              {serviceData.description}
            </motion.p>

            {/* Use Cases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {serviceData.useCases.map((useCase, idx) => {
              const Icon = iconMap[useCase.icon] || MessageSquare;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className={`p-6 rounded-xl ${
                      theme === 'dark' ? 'bg-dark-card border border-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${serviceData.gradient} mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {useCase.title}
                    </h3>
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {useCase.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            Key Features
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceData.keyFeatures.map((feature, idx) => {
              const Icon = iconMap[feature.icon] || CheckCircle;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`p-6 rounded-xl cursor-pointer transition-all ${
                    theme === 'dark' ? 'bg-dark-card border border-gray-800 hover:border-blue-500/50' : 'bg-white shadow-md hover:shadow-xl'
                  }`}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br ${serviceData.gradient} mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-8"
            >
              <h2 className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Advanced Features
              </h2>
              <button
                onClick={() => setExpandedAdvanced(!expandedAdvanced)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                  {expandedAdvanced ? 'Show Less' : 'Show More'}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedAdvanced ? 'rotate-180' : ''} ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                />
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${expandedAdvanced ? 'block' : 'hidden'}`}
            >
              {serviceData.advancedFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className={`w-5 h-5 mt-1 flex-shrink-0 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    {feature}
                  </span>
                </div>
              ))}
            </motion.div>
            {!expandedAdvanced && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {serviceData.advancedFeatures.slice(0, 4).map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className={`w-5 h-5 mt-1 flex-shrink-0 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                    <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-cyan-50'}`}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-12 justify-center"
          >
            <Brain className="w-10 h-10 text-purple-500" />
            <h2 className={`text-4xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              AI-Powered Features
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {serviceData.aiFeatures.map((feature, idx) => {
              const Icon = iconMap[feature.icon] || Brain;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`p-6 rounded-xl ${
                    theme === 'dark' ? 'bg-gradient-to-br from-purple-900/50 to-cyan-900/50 border border-purple-500/30' : 'bg-white shadow-lg border border-purple-200'
                  }`}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={`text-xl font-semibold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            How It Works
          </motion.h2>
          <div className="max-w-4xl mx-auto">
            {serviceData.howItWorks.map((step, idx) => {
              const Icon = iconMap[step.icon] || Settings;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-start gap-6 mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${serviceData.gradient} flex items-center justify-center text-white text-2xl font-bold`}>
                      {step.step}
                    </div>
                    {idx < serviceData.howItWorks.length - 1 && (
                      <div className={`w-1 h-16 ml-8 ${serviceData.gradient.includes('blue') ? 'bg-blue-500' : 'bg-cyan-500'}`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className={`w-6 h-6 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                      <h3 className={`text-2xl font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital Marketing Packages */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            NanoFlows AI Product Suite – Pricing & Packages
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {dmPricing.map((tier, idx) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative p-8 rounded-2xl border ${
                  theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white shadow-lg border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{tier.tier}</h3>
                  <Tag className={`w-5 h-5 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                </div>
                <div className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{tier.price}</div>
                <div className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{tier.audience}</div>
                <div className="space-y-2 mb-6">
                  {tier.includes.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 mt-1 text-emerald-500" />
                      <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{item}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => handlePlanSelect(tier.tier, tier.price, 'Digital')}
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    selectedPlan?.tier === `${tier.tier} (Digital)`
                      ? theme === 'dark'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : theme === 'dark'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:from-blue-400 hover:to-cyan-400'
                  }`}
                >
                  {selectedPlan?.tier === `${tier.tier} (Digital)` ? '✓ Selected' : `Choose ${tier.tier}`}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Marketing Add-Ons */}
      <section className={`py-14 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <Plus className={`w-8 h-8 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
            <h2 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Extra Features Add-Ons</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {dmAddOns.map((addOn, idx) => (
              <motion.div
                key={`${addOn.name}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`p-4 rounded-xl border ${
                  theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{addOn.name}</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{addOn.desc}</div>
                  </div>
                  <Tag className={`w-5 h-5 flex-shrink-0 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                </div>
                <div className={`text-sm font-semibold mb-3 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{addOn.price}</div>
                <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                    checked={!!selectedAddOns[addOn.name]}
                    onChange={() => handleAddOnToggle(addOn.name)}
                  />
                  <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}>
                    {selectedAddOns[addOn.name] ? '✓ Added' : 'Add to Plan'}
                  </span>
                </label>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-Upgraded Digital Marketing Packages */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            AI-Upgraded Digital Marketing Packages (3-Tier Model)
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {aiPricing.map((tier, idx) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative p-8 rounded-2xl border ${
                  theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white shadow-lg border-gray-200'
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3 right-4 px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                    {tier.badge}
                  </span>
                )}
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{tier.tier}</h3>
                  <Tag className={`w-5 h-5 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                </div>
                <div className={`text-3xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{tier.price}</div>
                <div className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{tier.audience}</div>
                <div className="space-y-2 mb-4">
                  {(tier.features || []).map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 mt-1 text-emerald-500" />
                      <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className={`text-sm font-semibold mb-2 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>AI Automations</div>
                <div className="space-y-2 mb-4">
                  {(tier.aiAutomations || []).map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 mt-1 text-purple-500" />
                      <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}>{item}</span>
                    </div>
                  ))}
                </div>
                <div className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Best for: {tier.bestFor}</div>
                <button
                  onClick={() => handlePlanSelect(tier.tier, tier.price, 'AI')}
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    selectedPlan?.tier === `${tier.tier} (AI)`
                      ? theme === 'dark'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                        : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                      : theme === 'dark'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:from-blue-400 hover:to-cyan-400'
                  }`}
                >
                  {selectedPlan?.tier === `${tier.tier} (AI)` ? '✓ Selected' : `Choose ${tier.tier}`}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Add-Ons */}
      <section className={`py-14 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <Plus className={`w-8 h-8 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
            <h2 className={`text-3xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI Add-On Services</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {aiAddOns.map((addOn, idx) => (
              <motion.div
                key={`${addOn.name}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`p-4 rounded-xl border ${
                  theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{addOn.name}</div>
                    <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{addOn.desc}</div>
                  </div>
                  <Tag className={`w-5 h-5 flex-shrink-0 ${serviceData.gradient.includes('blue') ? 'text-blue-500' : 'text-cyan-500'}`} />
                </div>
                <div className={`text-sm font-semibold mb-3 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{addOn.price}</div>
                <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-blue-500 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
                    checked={!!selectedAddOns[addOn.name]}
                    onChange={() => handleAddOnToggle(addOn.name)}
                  />
                  <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}>
                    {selectedAddOns[addOn.name] ? '✓ Added' : 'Add to Plan'}
                  </span>
                </label>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Summary */}
      <section className={`py-14 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6 max-w-4xl">
          <div
            className={`p-6 rounded-2xl border ${
              theme === 'dark' ? 'bg-dark-card border-gray-800' : 'bg-white border-gray-200 shadow-md'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Your Selection</h3>
              <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Select a package and add-ons to view total
              </div>
            </div>

            <div className="space-y-3">
              <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Plan: {selectedPlan ? `${selectedPlan.tier} — ${selectedPlan.price}` : 'None selected'}
              </div>
              <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Add-Ons:
                <ul className="list-disc list-inside">
                  {allAddOns.filter((a) => selectedAddOns[a.name]).length === 0 && <li>None</li>}
                  {allAddOns
                    .filter((a) => selectedAddOns[a.name])
                    .map((a) => (
                      <li key={a.name}>{`${a.name} — ${a.price}`}</li>
                    ))}
                </ul>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Total: {formatRange(totals.min, totals.max)}
                </div>
                <button
                  onClick={() => {
                    if (!user) {
                      navigate('/login', { state: { from: location.pathname } });
                      return;
                    }
                    if (selectedPlan) {
                      navigate('/service-cart');
                    }
                  }}
                  className={`px-6 py-3 rounded-xl font-semibold transition ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-500 hover:to-cyan-500'
                      : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:from-blue-400 hover:to-cyan-400'
                  } ${!selectedPlan ? 'opacity-60 cursor-not-allowed' : ''}`}
                  disabled={!selectedPlan}
                >
                  {selectedPlan ? 'View Cart' : 'Select a Plan First'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            Why Choose This Solution
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {serviceData.benefits.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon] || CheckCircle;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`p-8 rounded-xl ${
                    theme === 'dark' ? 'bg-dark-card border border-gray-800' : 'bg-white shadow-lg'
                  }`}
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br ${serviceData.gradient} mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className={`text-xl font-semibold mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {benefit.title}
                  </h3>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    {benefit.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            Built With Modern Technology
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {serviceData.technologies.map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className={`p-6 rounded-xl text-center cursor-pointer transition-all ${
                  theme === 'dark' ? 'bg-dark-card border border-gray-800 hover:border-blue-500/50' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <div className={`font-semibold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {tech.name}
                </div>
                <div className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  {tech.category}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Tabs Section */}
      <section className={`py-16 ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl font-bold mb-8 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            Built With Modern Technology
          </motion.h2>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              { key: 'software', label: 'Software Technologies' },
              { key: 'aiTech', label: 'AI Technologies' },
              { key: 'aiSaas', label: 'AI SaaS Product Ideas' },
              { key: 'aiFeatures', label: 'AI Features for Your Website' },
              { key: 'itServices', label: 'IT Services List' },
              { key: 'digitalMarketing', label: 'Digital Marketing Services' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setTechTab(tab.key as typeof techTab)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
                  techTab === tab.key
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-transparent'
                    : theme === 'dark'
                      ? 'text-gray-300 border-gray-700 hover:border-blue-500'
                      : 'text-gray-700 border-gray-200 hover:border-blue-500'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={techTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`p-6 rounded-2xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-700/50'
                : 'bg-gray-50 border border-gray-200'
            }`}
          >
            <h3 className={`text-2xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              {technologyContent[techTab].title}
            </h3>
            <ul className="space-y-2">
              {technologyContent[techTab].items.map((item, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-2 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  <Check className={`w-4 h-4 mt-1 ${techTab === 'aiTech' ? 'text-purple-500' : 'text-blue-500'}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WhatsAppCRMDetailPage;

