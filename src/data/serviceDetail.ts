import generated from './services.generated.json';

type ProductEntry = (typeof generated.products)[number];

export type ServiceDetail = {
  id: string;
  title: string;
  number: number;
  category: string;
  tagline: string;
  description: string;
  heroImage: string;
  gradient: string;
  targetAudience: string[];
  useCases: { title: string; icon: string; desc: string }[];
  keyFeatures: { title: string; icon: string; desc: string }[];
  advancedFeatures: string[];
  aiFeatures: { title: string; desc: string; icon: string }[];
  howItWorks: { step: number; title: string; description: string; icon: string }[];
  benefits: { title: string; desc: string; icon: string }[];
  technologies: { name: string; category: string; icon: string }[];
  stats: { value: string; label: string; icon: string }[];
  aiSaasFeatures: string[];
  aiUxFeatures: string[];
  digitalMarketingFeatures: string[];
  digitalMarketingPricing: {
    tier: string;
    price: string;
    audience: string;
    includes: string[];
  }[];
  digitalMarketingAddOns: { name: string; price: string; desc: string }[];
  aiMarketingPricing: {
    tier: string;
    price: string;
    badge?: string;
    audience: string;
    features: string[];
    aiAutomations: string[];
    bestFor: string;
  }[];
  aiMarketingAddOns: { name: string; price: string; desc: string }[];
};

const gradients = [
  'from-blue-500 to-cyan-600',
  'from-purple-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-amber-600',
  'from-rose-500 to-pink-600',
  'from-slate-500 to-gray-700',
];

const heroImages = [
  'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1920&q=80',
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80',
  'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=1920&q=80',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1920&q=80',
];

const pick = <T,>(arr: T[], index: number) => arr[index % arr.length];

const baseUseCases = (name: string) => [
  { title: 'Customer Engagement', icon: 'MessageSquare', desc: `Engage users for ${name}` },
  { title: 'Lead Management', icon: 'Target', desc: 'Track and prioritize opportunities' },
  { title: 'Automation', icon: 'Workflow', desc: 'Automate repetitive tasks and follow-ups' },
  { title: 'Analytics', icon: 'BarChart3', desc: 'Measure performance and outcomes' },
];

const baseKeyFeatures = (name: string) => [
  { title: 'Configurable Workflows', icon: 'Settings', desc: `Tailor ${name} to your process` },
  { title: 'Team Collaboration', icon: 'Users', desc: 'Multi-user roles and permissions' },
  { title: 'Dashboards', icon: 'BarChart3', desc: 'KPIs and trend visualizations' },
  { title: 'Integrations', icon: 'Code', desc: 'API + webhooks for third-party tools' },
  { title: 'Security', icon: 'Shield', desc: 'RBAC, audit logs, and backup options' },
  { title: 'Templates', icon: 'FileText', desc: 'Reusable responses and assets' },
];

const baseAdvanced = [
  'AI assistance for routing, replies, and scoring',
  'Scheduled and event-based automations',
  'Webhooks for Zapier/Make and custom pipelines',
  'Role-based access control with audit trails',
  'Analytics with exportable reports',
  'Scalable cloud deployment options',
];

const baseAI = [
  { title: 'Smart Assistant', desc: 'Conversational assistant for common queries', icon: 'Bot' },
  { title: 'Anomaly Detection', desc: 'Detect risky or unusual activity automatically', icon: 'Shield' },
  { title: 'Lead Scoring', desc: 'Prioritize prospects using predictive models', icon: 'Target' },
];

const baseHow = [
  { step: 1, title: 'Configure', description: 'Connect channels, users, and data sources', icon: 'Settings' },
  { step: 2, title: 'Onboard Data', description: 'Import contacts, items, or inventory', icon: 'Database' },
  { step: 3, title: 'Automate', description: 'Set rules, alerts, and AI assistance', icon: 'Workflow' },
  { step: 4, title: 'Optimize', description: 'Track metrics and iterate on performance', icon: 'BarChart3' },
];

const baseBenefits = [
  { title: 'Efficiency', desc: 'Automate repetitive work and reduce manual steps', icon: 'Zap' },
  { title: 'Visibility', desc: 'Centralize data and track outcomes in real time', icon: 'Eye' },
  { title: 'Scalability', desc: 'Add users, channels, and workloads as you grow', icon: 'Rocket' },
  { title: 'Reliability', desc: 'Backups, monitoring, and error handling built-in', icon: 'Shield' },
];

const baseTech = [
  { name: 'React.js', category: 'Frontend', icon: '⚛️' },
  { name: 'TypeScript', category: 'Frontend', icon: '📘' },
  { name: 'Node.js', category: 'Backend', icon: '🟢' },
  { name: 'Express.js', category: 'Backend', icon: '🛣️' },
  { name: 'PostgreSQL / MySQL', category: 'Database', icon: '🗄️' },
  { name: 'Redis', category: 'Cache', icon: '🟥' },
  { name: 'OpenAI / LLM', category: 'AI/ML', icon: '🤖' },
  { name: 'Docker + CI/CD', category: 'DevOps', icon: '⚙️' },
];

const baseStats = [
  { value: '100+', label: 'Features', icon: 'Sparkles' },
  { value: '24/7', label: 'Support', icon: 'Clock' },
  { value: 'Cloud', label: 'Deployment', icon: 'Cloud' },
  { value: 'AI', label: 'Enabled', icon: 'Brain' },
];

const buildDetail = (entry: ProductEntry): ServiceDetail => {
  const idx = entry.number - 1;
  const gradient = pick(gradients, idx);
  const heroImage = pick(heroImages, idx);
  const name = entry.name;
  const description = entry.description || `Modern ${name} covering workflows, automation, and analytics.`;

  const toFeatureObjects = (items: string[]) =>
    (items && items.length ? items : baseKeyFeatures(name).map((f) => f.title)).map((title, i) => ({
      title,
      icon: pick(['Sparkles', 'CheckCircle', 'Zap', 'TrendingUp', 'Shield', 'Workflow', 'Database', 'MessageSquare', 'Target', 'BarChart3', 'Settings', 'Bot'], i),
      desc: '',
    }));

  const toAIObjects = (items: string[]) =>
    (items && items.length ? items : baseAI.map((f) => f.title)).map((title, i) => ({
      title,
      desc: '',
      icon: pick(['Bot', 'Shield', 'Brain', 'Sparkles', 'Target'], i),
    }));

const describeStep = (title: string, category: string, name: string) => {
  const t = title.toLowerCase();
  if (t.includes('gst')) return 'Generate compliant invoices and summaries, ready for filing.';
  if (t.includes('stock') || t.includes('inventory'))
    return 'Track levels, set alerts, and keep reorder points healthy.';
  if (t.includes('purchase') || t.includes('sales'))
    return 'Monitor cashflow, taxes, and performance with clear reports.';
  if (t.includes('barcode')) return 'Scan to add/sell items faster and reduce errors.';
  if (t.includes('discover')) return `Map goals, data, and workflows for ${name}.`;
  if (t.includes('configure')) return 'Set roles, rules, integrations, and data sources.';
  if (t.includes('automate')) return 'Trigger alerts, journeys, and AI assistance.';
  if (t.includes('measure')) return 'Review dashboards, KPIs, and iterate improvements.';
  return `${title} — tailored for ${category.toLowerCase()} in ${name}.`;
};

const toHow = (items: string[], category: string, name: string) => {
  const source = items && items.length ? items : baseHow.map((h) => h.title);
  return source.map((title, i) => ({
    step: i + 1,
    title,
    description: describeStep(title, category, name),
    icon: pick(['Settings', 'Workflow', 'BarChart3', 'Rocket', 'Zap'], i),
  }));
};

  return {
    id: entry.slug,
    title: name,
    number: entry.number,
    category: entry.category,
    tagline: `${name} with automation, analytics, and AI.`,
    description,
    heroImage,
    gradient,
    targetAudience: ['Startups', 'SMBs', 'Enterprises', 'Agencies'],
    useCases: baseUseCases(name),
    keyFeatures: toFeatureObjects(entry.keyFeatures || []),
    advancedFeatures: (entry.advancedFeatures && entry.advancedFeatures.length ? entry.advancedFeatures : baseAdvanced),
    aiFeatures: toAIObjects(entry.aiFeatureList || []),
    howItWorks: toHow(entry.howItWorks || [], entry.category, name),
    benefits: baseBenefits,
    technologies: baseTech,
    stats: baseStats,
    aiSaasFeatures: entry.aiSaasFeatures,
    aiUxFeatures: entry.aiUxFeatures,
    digitalMarketingFeatures: entry.digitalMarketingFeatures,
    digitalMarketingPricing: entry.digitalMarketingPricing,
    digitalMarketingAddOns: entry.digitalMarketingAddOns,
    aiMarketingPricing: entry.aiMarketingPricing,
    aiMarketingAddOns: entry.aiMarketingAddOns,
  };
};

export const servicesIndex = generated.products.map((p) => ({
  number: p.number,
  name: p.name,
  slug: p.slug,
  category: p.category,
}));

export const getServiceBySlug = (slug: string): ServiceDetail | undefined => {
  const entry = generated.products.find((p) => p.slug === slug);
  return entry ? buildDetail(entry) : undefined;
};

export const getServiceByNumber = (number: number): ServiceDetail | undefined => {
  const entry = generated.products.find((p) => p.number === number);
  return entry ? buildDetail(entry) : undefined;
};

