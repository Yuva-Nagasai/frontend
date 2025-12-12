import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(process.cwd(), 'frontend');
const SOURCE = path.join(ROOT, 'attached_assets', '100 subservices .txt');
const OUTPUT = path.join(ROOT, 'src', 'data', 'services.generated.json');
const PRICING_SOURCE = path.join(ROOT, 'attached_assets', 'pricing.txt');

const raw = fs.readFileSync(SOURCE, 'utf8');
const rawPricing = fs.existsSync(PRICING_SOURCE) ? fs.readFileSync(PRICING_SOURCE, 'utf8') : '';

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const lines = raw.split(/\r?\n/);
const pricingLines = rawPricing.split(/\r?\n/);

// -----------------------------
// Pricing.txt parser (Starter/Standard/Premium + add-ons per service)
// -----------------------------
const formatRupees = (numStr) => {
  const n = Number(numStr.replace(/,/g, ''));
  if (Number.isNaN(n)) return numStr;
  return `₹${n.toLocaleString('en-IN')}`;
};

const parsePricingFile = () => {
  if (!rawPricing) return [];
  const blocks = [];
  let current = null;
  for (const line of pricingLines) {
    const head = line.match(/^(\d+)\.\s*(.+)$/);
    if (head) {
      if (current) blocks.push(current);
      current = { index: Number(head[1]), name: head[2], starter: '', standard: '', premium: '' };
      continue;
    }
    if (!current) continue;
    const starter = line.match(/Starter\s*[–-]\s*■?\s*([\d,]+)/i);
    const standard = line.match(/Standard\s*[–-]\s*■?\s*([\d,]+)/i);
    const premium = line.match(/Premium\s*[–-]\s*■?\s*([\d,]+)/i);
    if (starter) current.starter = formatRupees(starter[1]);
    if (standard) current.standard = formatRupees(standard[1]);
    if (premium) current.premium = formatRupees(premium[1]);
  }
  if (current) blocks.push(current);
  return blocks;
};

const pricingList = parsePricingFile();

const pickPricingForIndex = (idx) => {
  const found = pricingList.find((p) => p.index === idx);
  if (!found) return null;
  const addOnBase = [
    { name: 'Custom module', price: '₹5,000–₹15,000', desc: 'Tailored functionality' },
    { name: 'Mobile App Add-on', price: '₹8,000–₹25,000', desc: 'Companion mobile experience' },
    { name: 'Extra automation packs', price: '₹2,000–₹6,000', desc: 'Additional automation flows' },
    { name: 'White labeling', price: '₹7,000–₹12,000', desc: 'Custom branding' },
  ];
  return {
    pricing: [
      {
        tier: 'Starter',
        price: found.starter,
        audience: 'Core essentials for a single user/limited use',
        includes: ['Core essential features', 'Basic dashboard', 'Single-user/limited-use version', 'Standard support'],
      },
      {
        tier: 'Standard',
        price: found.standard,
        audience: 'Teams needing full modules and automation',
        includes: [
          'Includes all Starter features',
          'Full module access',
          'Multi-user access',
          'Advanced reporting',
          'Automation tools included',
        ],
      },
      {
        tier: 'Premium',
        price: found.premium,
        audience: 'AI-ready, API/Webhooks, and white-label needs',
        includes: [
          'Includes all Standard features',
          'AI features (where applicable)',
          'API/Webhooks access',
          'White-labeling option',
          'Priority support',
        ],
      },
    ],
    addOns: addOnBase,
  };
};

// -----------------------------
// Helper: pricing & add-ons data
// -----------------------------
const dmAddOns = [
  { name: 'Website Redesign', price: '₹15,000–₹50,000', desc: 'UI/UX revamp & performance' },
  { name: 'CRM Setup', price: '₹10,000', desc: 'Pipelines, roles, automations' },
  { name: 'AI Telecalling System Setup', price: '₹12,999', desc: 'VoiceBot IVR + lead capture' },
  { name: 'WhatsApp Business API Setup', price: 'Custom', desc: 'Number onboarding + templates' },
  { name: 'Branding Kit', price: '₹10,000', desc: 'Logos, templates, color system' },
  { name: 'Social Media Automation System', price: '₹7,999', desc: 'Auto-post + scheduling' },
  { name: 'Lead Generation (Real Estate / Education / Health)', price: '₹8,999–₹29,999', desc: 'Campaign + landing + nurture' },
];

const aiAddOns = [
  { name: 'Website Redesign', price: '₹15,000–₹50,000', desc: 'UI/UX revamp & performance' },
  { name: 'CRM Setup', price: '₹10,000', desc: 'Pipelines, roles, automations' },
  { name: 'AI Telecalling System (VoiceBot)', price: '₹12,999', desc: 'VoiceBot IVR + lead capture' },
  { name: 'WhatsApp Business API Setup', price: 'Custom', desc: 'Number onboarding + templates' },
  { name: 'Branding Kit', price: '₹10,000', desc: 'Logos, templates, color system' },
  { name: 'AI Social Media Automation System', price: '₹7,999', desc: 'Auto-post + scheduling' },
  { name: 'Lead Generation for Real Estate / Education / Health', price: '₹8,999–₹29,999', desc: 'Campaign + landing + nurture' },
  { name: 'AI Content Generator Access', price: '₹999/month', desc: 'AI content tools' },
  { name: 'AI Chatbot WhatsApp Integration', price: 'Custom', desc: 'Flows + automation' },
  { name: 'AI Dashboard Custom Setup', price: 'Custom', desc: 'KPIs, alerts, reporting' },
];

const baseDMFeatures = {
  starter: [
    'Social Media Setup (FB + Instagram + Google Business)',
    '12 Social Media Posts per Month',
    'SEO Basic Setup',
    'Keyword Research (10 keywords)',
    '4 Blog Posts / Month (AI-assisted)',
    'Local SEO Optimization',
    'Basic Branding Templates',
    'WhatsApp Auto-Reply Setup',
    'Monthly Performance Report',
  ],
  growthExtra: [
    '20 Premium Social Media Posts',
    '4 Reels / Short Videos',
    'Google Ads Setup (₹10K–₹50K budget handling)',
    'Facebook/Instagram Ads',
    'SEO Optimization (20–30 keywords)',
    'Competitor Analysis',
    'Lead Generation Funnel Setup',
    'Landing Page Creation',
    'AI Chatbot for Website',
    'WhatsApp Broadcast Automation',
    'Email Marketing (2 campaigns/month)',
    'Weekly Reports & Strategy Calls',
  ],
  premiumExtra: [
    '40 Premium Social Posts (custom designs)',
    '8 Reels / Short-Video Edits',
    'Full SEO Management (50–100 keywords)',
    'Advanced Google Ads + YouTube Ads',
    'AI-Based Lead Scoring System',
    'AI CRM + Automation Setup',
    'WhatsApp + Email AI Follow-Up System',
    'Multi-channel Retargeting',
    'Sales Funnel Automation',
    'Reputation Management (Reviews, Ratings)',
    'Quarterly Video Advertisement',
    'Full Analytics Dashboard',
    'Dedicated Account Manager',
  ],
};

const baseAIAutomations = {
  starter: [
    'AI Caption Generator for Social Posts',
    'Auto-schedule posting via AI',
    'AI Content Optimization for SEO keywords',
    'AI chatbot for lead capture on website/WhatsApp',
    'Smart Post Timing Suggestions (AI-based engagement prediction)',
    'AI Keyword Gap Analysis',
    'Auto Reports & Insights (AI summary)',
  ],
  growthExtra: [
    'Predictive Lead Scoring (AI qualifies leads automatically)',
    'AI Ad Copy Generator',
    'AI A/B Testing for ads & landing pages',
    'Automated WhatsApp Follow-up Messages',
    'AI-based Competitor Monitoring',
    'Auto-nurturing email flows',
    'Heatmap + Behavior Tracking AI',
    'Real-time AI dashboard for campaign performance',
  ],
  premiumExtra: [
    'AI Multi-Step Workflow Automation (Emails, WhatsApp, CRM)',
    'AI Smart Lead Router (assigns leads automatically)',
    'Predictive ROI Forecasting',
    'Omni-channel AI Retargeting System',
    'AI-driven competitor & keyword monitoring',
    'Auto-generated Monthly Business Report',
    'AI Chatbot + AI Voicebot for Sales',
    'Customer Intent Detection',
    'Lead Churn Prediction AI',
    'Sales Pipeline AI Optimization',
  ],
};

const addOnsByCategory = {
  'Marketplace & E-Commerce': [{ name: 'Catalog & SKU Setup', price: '₹8,000', desc: 'Products, variants, tax, shipping' }],
  'Education / Healthcare / Social': [{ name: 'Compliance Pack', price: '₹12,000', desc: 'Consent, audit, data retention' }],
  'Travel / Restaurant / Inventory / ERP': [{ name: 'Inventory Migration', price: '₹9,000', desc: 'Data import + reconciliation' }],
  'POS / ERP / Media': [{ name: 'Hardware Integration', price: '₹11,000', desc: 'Printers, scanners, POS devices' }],
  'AI & Automation / Security': [{ name: 'Model Fine-tuning', price: '₹18,000', desc: 'Custom datasets + evaluation' }],
};

const pricingByCategory = {
  'Business & CRM': {
    starter: { price: '₹4,999/mo', audience: 'Small teams', bestFor: 'SMBs, services, agencies' },
    growth: { price: '₹12,999/mo', audience: 'Growing teams', bestFor: 'Multi-team ops, sales pods', badge: 'Most Popular' },
    premium: { price: '₹24,999/mo', audience: 'Scaling orgs', bestFor: 'Multi-branch/enterprise' },
  },
  'Marketplace & E-Commerce': {
    starter: { price: '₹9,999/mo', audience: 'New stores', bestFor: 'D2C, local brands' },
    growth: { price: '₹24,999/mo', audience: 'Scaling stores', bestFor: 'Multi-SKU / multi-geo', badge: 'Most Popular' },
    premium: { price: '₹49,999/mo', audience: 'Enterprise commerce', bestFor: 'Large catalogs, ops teams' },
  },
  'Education / Healthcare / Social': {
    starter: { price: '₹7,999/mo', audience: 'Clinics / institutes', bestFor: 'Small campuses / clinics' },
    growth: { price: '₹18,999/mo', audience: 'Networks', bestFor: 'Multi-branch health/edu', badge: 'Most Popular' },
    premium: { price: '₹39,999/mo', audience: 'Enterprise', bestFor: 'Hospitals/universities' },
  },
  'Travel / Restaurant / Inventory / ERP': {
    starter: { price: '₹6,999/mo', audience: 'Single location', bestFor: 'Boutique hotels / cafés' },
    growth: { price: '₹16,999/mo', audience: 'Chains', bestFor: 'Multi-location ops', badge: 'Most Popular' },
    premium: { price: '₹34,999/mo', audience: 'Enterprise', bestFor: 'Franchises / large ops' },
  },
  'POS / ERP / Media': {
    starter: { price: '₹8,499/mo', audience: 'SMBs', bestFor: 'Shops, studios' },
    growth: { price: '₹19,999/mo', audience: 'Growing ops', bestFor: 'Multi-branch / media teams', badge: 'Most Popular' },
    premium: { price: '₹44,999/mo', audience: 'Enterprise', bestFor: 'High-volume ops' },
  },
  'AI & Automation / Security': {
    starter: { price: '₹12,999/mo', audience: 'AI pilots', bestFor: 'Teams starting with AI' },
    growth: { price: '₹29,999/mo', audience: 'Production AI', bestFor: 'AI-first workflows', badge: 'Most Popular' },
    premium: { price: '₹59,999/mo', audience: 'Enterprise AI', bestFor: 'Mission-critical AI' },
  },
};

const adjustFactor = (number) => 1 + ((number % 6) * 0.03); // 0%..15% uplift for uniqueness
const fmt = (n) => `₹${Math.round(n / 100) * 100}`.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + '/month';
const fmtRange = (low, high) => {
  const lowFmt = `₹${Math.round(low / 100) * 100}`.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  const highFmt = `₹${Math.round(high / 100) * 100}`.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${lowFmt}–${highFmt}/month`;
};

const buildDigitalMarketingPricing = (idx) => {
  const mapped = pickPricingForIndex(idx);
  if (mapped) return mapped.pricing;
  const starterPrice = '₹9,999/month';
  const growthPrice = '₹24,999/month';
  const premiumPrice = '₹49,999–₹99,999/month';
  return [
    {
      tier: 'Starter Digital Marketing Package',
      price: starterPrice,
      audience: 'Small businesses & startups',
      includes: baseDMFeatures.starter,
    },
    {
      tier: 'Growth Digital Marketing Package',
      price: growthPrice,
      audience: 'Service businesses, SMEs, growing brands',
      includes: ['Everything in Starter +', ...baseDMFeatures.growthExtra],
    },
    {
      tier: 'Premium Business Domination Package',
      price: premiumPrice,
      audience: 'Rapid scaling & branding',
      includes: ['Everything in Growth +', ...baseDMFeatures.premiumExtra],
    },
  ];
};

const buildAIMarketingPricing = (category) => {
  const tier = pricingByCategory[category] || pricingByCategory['Business & CRM'];
  const starterPrice = '₹9,999/month';
  const growthPrice = '₹24,999/month';
  const premiumPrice = '₹49,999–₹99,999/month';

  const starterFeatures = baseDMFeatures.starter;
  const growthFeatures = ['Everything in Starter +', ...baseDMFeatures.growthExtra];
  const premiumFeatures = ['Everything in Growth +', ...baseDMFeatures.premiumExtra];

  const starterAI = baseAIAutomations.starter;
  const growthAI = baseAIAutomations.growthExtra;
  const premiumAI = baseAIAutomations.premiumExtra;

  return [
    {
      tier: 'Starter AI Marketing Package',
      price: starterPrice,
      badge: tier.starter.badge || '',
      audience: 'AI-powered essentials for small businesses & startups',
      features: starterFeatures,
      aiAutomations: starterAI,
      bestFor: 'New businesses, local shops, coaches, freelancers, consultants',
    },
    {
      tier: 'Growth AI Marketing Package',
      price: growthPrice,
      badge: tier.growth.badge || '',
      audience: 'AI-enhanced marketing with automation, funnels & ads',
      features: growthFeatures,
      aiAutomations: growthAI,
      bestFor: 'SMEs, service businesses, healthcare, real estate, education',
    },
    {
      tier: 'Premium AI Business Domination Package',
      price: premiumPrice,
      badge: tier.premium.badge || '',
      audience: 'Full-scale AI automation, omni-channel ads, and business growth',
      features: premiumFeatures,
      aiAutomations: premiumAI,
      bestFor: 'Fast-growing companies, hospitals, real estate groups, e-commerce, enterprise',
    },
  ];
};

const buildAddOns = (category, base, idx) => {
  const mapped = pickPricingForIndex(idx);
  const baseSet = mapped ? mapped.addOns : base;
  const extras = addOnsByCategory[category] || [];
  return [...baseSet, ...extras];
};

const extractNumbered = (marker, count) => {
  const idx = raw.indexOf(marker);
  if (idx === -1) throw new Error(`Marker not found: ${marker}`);
  const section = raw.slice(idx);
  const matches = [...section.matchAll(/^(\d+)\.\s*(.+)$/gm)].map((m) => ({
    number: Number(m[1]),
    name: m[2].trim(),
  }));
  if (matches.length < count) {
    throw new Error(`Expected ${count} items after ${marker}, found ${matches.length}`);
  }
  return matches.slice(0, count);
};

const products = extractNumbered('100+ Website & Software Services', 104);
const aiUxFeatures = extractNumbered('100 AI Features for Your Website', 100);
const aiSaasFeatures = extractNumbered('0 AI SaaS Product Ideas (Full List)', 100);
const digitalMarketingFeatures = extractNumbered('Digital Marketing Services (Full List)', 100);

const categoryRanges = [
  { range: [1, 25], category: 'Business & CRM' },
  { range: [26, 44], category: 'Marketplace & E-Commerce' },
  { range: [45, 60], category: 'Education / Healthcare / Social' },
  { range: [61, 75], category: 'Travel / Restaurant / Inventory / ERP' },
  { range: [76, 90], category: 'POS / ERP / Media' },
  { range: [91, 104], category: 'AI & Automation / Security' },
];

const aiSaasRangeMap = [
  { range: [1, 25], slice: [1, 20] },
  { range: [26, 44], slice: [21, 40] },
  { range: [45, 60], slice: [41, 55] },
  { range: [61, 75], slice: [56, 70] },
  { range: [76, 90], slice: [71, 80] },
  { range: [91, 104], slice: [81, 100] },
];

const aiUxRangeMap = [
  { range: [1, 25], slice: [1, 20] },
  { range: [26, 44], slice: [21, 40] },
  { range: [45, 60], slice: [41, 60] },
  { range: [61, 75], slice: [61, 80] },
  { range: [76, 90], slice: [81, 90] },
  { range: [91, 104], slice: [91, 100] },
];

const digitalMarketingRangeMap = [
  { range: [1, 25], slice: [1, 20] },
  { range: [26, 44], slice: [21, 40] },
  { range: [45, 60], slice: [41, 55] },
  { range: [61, 75], slice: [56, 70] },
  { range: [76, 90], slice: [71, 80] },
  { range: [91, 104], slice: [81, 100] },
];

const pickSlice = (list, slice) => {
  const [start, end] = slice;
  return list.slice(start - 1, end).map((item) => item.name);
};

const findMappedSlice = (number, map) => {
  const match = map.find(({ range: [s, e] }) => number >= s && number <= e);
  return match ? match.slice : map[map.length - 1].slice;
};

const findCategory = (number) => {
  const match = categoryRanges.find(({ range: [s, e] }) => number >= s && number <= e);
  return match ? match.category : 'General';
};

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const bulletLine = (line) => line.replace(/^[•\-\u2022]+\s*/, '').trim();
const isHeading = (line) => /^Key Features|^Additional Advanced Features|^Advanced Features|^Advanced System Features|^AI-Powered Features|^AI Powered Features|^AI Features/i.test(line.trim());

const extractSectionForProduct = (number, name) => {
  // Prefer the last occurrence matching the exact product name to avoid later numbered lists
  const matcher = new RegExp(`^${number}\\.\\s*${escapeRegExp(name)}(?:\\s|$|–)`);
  const indices = lines
    .map((l, idx) => ({ l, idx }))
    .filter(({ l }) => matcher.test(l))
    .map(({ idx }) => idx);
  if (!indices.length) return '';
  const startIdx = indices[indices.length - 1];
  let nextIdx = lines.length;
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (/^\d+\./.test(lines[i].trim())) {
      nextIdx = i;
      break;
    }
  }
  return lines.slice(startIdx, nextIdx).join('\n');
};

const collectBullets = (section, headingPatterns) => {
  const lines = section.split(/\r?\n/);
  let collecting = false;
  const bullets = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!collecting) {
      if (headingPatterns.some((pat) => pat.test(trimmed))) {
        collecting = true;
      }
      continue;
    }
    if (isHeading(trimmed) || /^\d+\./.test(trimmed)) break;
    if (/^[•\-\u2022]/.test(trimmed) && bulletLine(trimmed)) {
      bullets.push(bulletLine(trimmed));
    }
  }
  return bullets;
};

const extractDescription = (section) => {
  const lines = section.split(/\r?\n/);
  const desc = [];
  for (const line of lines.slice(1)) {
    const t = line.trim();
    if (!t) continue;
    if (isHeading(t) || /^[A-Z]\)/.test(t) || /^\d+\./.test(t) || /^Batch /.test(t)) break;
    if (/^Key Features/i.test(t)) break;
    desc.push(t);
    if (desc.join(' ').length > 280) break;
  }
  return desc.join(' ');
};

const iconPool = [
  'Sparkles',
  'CheckCircle',
  'Zap',
  'TrendingUp',
  'Shield',
  'Workflow',
  'Database',
  'MessageSquare',
  'Target',
  'BarChart3',
  'Settings',
  'Bot',
];

const pickIcon = (idx) => iconPool[idx % iconPool.length];

const result = {
  generatedFrom: path.relative(ROOT, SOURCE),
  products: products.map((p) => {
    const section = extractSectionForProduct(p.number, p.name);
    const keyFeatures = collectBullets(section, [/^Key Features/i]);
    const advancedFeatures = collectBullets(section, [/^Additional Advanced Features/i, /^Advanced Features/i, /^Advanced System Features/i]);
    const aiFeatures = collectBullets(section, [/^AI-Powered Features/i, /^AI Features/i]);
    const description = extractDescription(section) || `Detailed solution for ${p.name}.`;

    const howItWorks = (keyFeatures.length ? keyFeatures : advancedFeatures).slice(0, 4);
    const howSteps =
      howItWorks.length > 0
        ? howItWorks
        : ['Discover', 'Configure', 'Automate', 'Measure'];

    const aiSaasSlice = findMappedSlice(p.number, aiSaasRangeMap);
    const aiUxSlice = findMappedSlice(p.number, aiUxRangeMap);
    const dmSlice = findMappedSlice(p.number, digitalMarketingRangeMap);
    return {
      number: p.number,
      name: p.name,
      slug: slugify(p.name),
      category: findCategory(p.number),
      description,
      keyFeatures,
      advancedFeatures,
      aiFeatureList: aiFeatures,
      howItWorks: howSteps,
      aiSaasFeatures: pickSlice(aiSaasFeatures, aiSaasSlice),
      aiUxFeatures: pickSlice(aiUxFeatures, aiUxSlice),
      digitalMarketingFeatures: pickSlice(digitalMarketingFeatures, dmSlice),
      digitalMarketingPricing: buildDigitalMarketingPricing(p.number),
      digitalMarketingAddOns: buildAddOns(findCategory(p.number), dmAddOns, p.number),
      aiMarketingPricing: buildAIMarketingPricing(findCategory(p.number)),
      aiMarketingAddOns: buildAddOns(findCategory(p.number), aiAddOns),
    };
  }),
};

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
fs.writeFileSync(OUTPUT, JSON.stringify(result, null, 2), 'utf8');

console.log(`Generated ${result.products.length} services to ${path.relative(process.cwd(), OUTPUT)}`);

