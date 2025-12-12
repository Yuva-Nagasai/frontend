// Service Detail Data Utility
// This file contains comprehensive data for all 104 services

import {
  MessageSquare, Users, Tag, Megaphone, UserCircle, BarChart3, FileText, Code,
  Bot, Shield, Target, Settings, Workflow, Zap, Rocket, Clock, Cloud, Brain,
  Sparkles, CheckCircle, ShoppingCart, GraduationCap, Globe, Film, Calendar,
  DollarSign, Lock, Building2, Package, Utensils, Pill, Briefcase, Calculator,
  CreditCard, Dumbbell, Scale, CalendarClock, Stethoscope, Truck, Car, Home,
  Building, Wrench, Scissors, Shirt, Camera, Music, Video, Newspaper, Heart,
  Church, PartyPopper, HeartHandshake, Network, MessageCircle, Play, CarFront,
  Bus, Plane, MapPin, Handshake, Gift, Coins, Wallet, Repeat, Smartphone,
  FileCheck, FolderOpen, QrCode, ParkingCircle, UserCheck, Phone, Mail, Ticket,
  MessageCircleMore, Store, FileSearch, Palette, Mic, TrendingUp,
} from 'lucide-react';

export interface ServiceDetailData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  gradient: string;
  targetAudience: string[];
  useCases: Array<{ title: string; icon: any; desc: string }>;
  keyFeatures: Array<{ title: string; icon: any; desc: string }>;
  advancedFeatures: string[];
  aiFeatures: Array<{ title: string; desc: string; icon: any }>;
  howItWorks: Array<{ step: number; title: string; description: string; icon: any }>;
  benefits: Array<{ title: string; desc: string; icon: any }>;
  technologies: Array<{ name: string; category: string; icon: string }>;
  stats: Array<{ value: string; label: string; icon: any }>;
  softwareTechnologies: string[];
  aiTechnologies: string[];
  aiSaaSProductIdeas: string[];
  aiFeaturesForWebsite: string[];
  itServicesList: string[];
  digitalMarketingServices: string[];
}

// Helper to get service image
const getServiceImage = (index: number) => {
  const images = [
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1920&q=80',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920&q=80',
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1920&q=80',
  ];
  return images[index % images.length];
};

// Get gradient by category
const getGradient = (category: string): string => {
  const gradients: Record<string, string> = {
    'business-crm': 'from-blue-500 to-cyan-600',
    'marketplace-ecommerce': 'from-purple-500 to-indigo-600',
    'education-learning': 'from-emerald-500 to-teal-600',
    'saas-products': 'from-amber-500 to-orange-600',
    'portal-cms': 'from-violet-500 to-purple-600',
    'creative-media': 'from-pink-500 to-rose-600',
    'booking-services': 'from-red-500 to-pink-600',
    'finance-tools': 'from-green-500 to-emerald-600',
    'security-utility': 'from-slate-500 to-gray-600',
    'ai-automation': 'from-cyan-500 to-blue-600',
  };
  return gradients[category] || 'from-blue-500 to-cyan-600';
};

// Extract category and index from service ID
const parseServiceId = (id: string): { category: string; index: number } => {
  const parts = id.split('-');
  if (parts.length >= 3) {
    const category = `${parts[0]}-${parts[1]}`;
    const index = parseInt(parts[2]) || 1;
    return { category, index };
  }
  return { category: 'business-crm', index: 1 };
};

// Get service number (1-104)
const getServiceNumber = (category: string, index: number): number => {
  const categoryRanges: Record<string, { start: number; count: number }> = {
    'business-crm': { start: 1, count: 25 },
    'marketplace-ecommerce': { start: 26, count: 19 },
    'education-learning': { start: 45, count: 6 },
    'saas-products': { start: 51, count: 7 },
    'portal-cms': { start: 58, count: 10 },
    'creative-media': { start: 68, count: 6 },
    'booking-services': { start: 74, count: 6 },
    'finance-tools': { start: 80, count: 9 },
    'security-utility': { start: 89, count: 7 },
    'ai-automation': { start: 96, count: 9 },
  };
  const range = categoryRanges[category];
  if (range) {
    return range.start + index - 1;
  }
  return 1;
};

// Generate comprehensive service detail data
export const getServiceDetailData = (serviceId: string): ServiceDetailData => {
  const { category, index } = parseServiceId(serviceId);
  const serviceNumber = getServiceNumber(category, index);
  const gradient = getGradient(category);

  // Generate title from service ID (e.g., "business-crm-1" -> "WhatsApp CRM System")
  const generateTitle = (id: string, category: string, index: number): string => {
    // For business-crm-1, use the known title
    if (id === 'business-crm-1') return 'WhatsApp CRM System';
    
    // Generate title from category and index
    const categoryNames: Record<string, string> = {
      'business-crm': 'Business & CRM',
      'marketplace-ecommerce': 'Marketplace & E-Commerce',
      'education-learning': 'Education & Learning',
      'saas-products': 'SAAS Products',
      'portal-cms': 'Portal & CMS',
      'creative-media': 'Creative & Media',
      'booking-services': 'Booking & Service',
      'finance-tools': 'Finance & Business',
      'security-utility': 'Security & Utility',
      'ai-automation': 'AI & Automation',
    };
    
    const categoryName = categoryNames[category] || 'Service';
    return `${categoryName} Solution ${index}`;
  };

  // Base structure for all services
  const baseData: ServiceDetailData = {
    id: serviceId,
    title: generateTitle(serviceId, category, index),
    tagline: `Professional ${generateTitle(serviceId, category, index).toLowerCase()} solution for your business needs`,
    description: `A comprehensive ${generateTitle(serviceId, category, index).toLowerCase()} solution designed to streamline your operations and boost productivity.`,
    heroImage: getServiceImage(serviceNumber - 1),
    gradient,
    targetAudience: ['Businesses', 'Entrepreneurs', 'Organizations'],
    useCases: [
      { title: 'Streamline Operations', icon: Workflow, desc: 'Automate and optimize your business processes' },
      { title: 'Increase Efficiency', icon: Zap, desc: 'Save time and resources with automated workflows' },
      { title: 'Better Management', icon: BarChart3, desc: 'Gain insights and control over your operations' },
      { title: 'Scale Your Business', icon: Rocket, desc: 'Grow without limitations' },
    ],
    keyFeatures: [
      { title: 'Easy to Use', icon: Settings, desc: 'Intuitive interface for seamless operations' },
      { title: 'Powerful Features', icon: Sparkles, desc: 'Comprehensive tools for all your needs' },
      { title: 'Secure & Reliable', icon: Shield, desc: 'Enterprise-grade security and reliability' },
      { title: '24/7 Support', icon: Clock, desc: 'Round-the-clock assistance when you need it' },
    ],
    advancedFeatures: [
      'Advanced analytics and reporting',
      'Customizable workflows',
      'Integration capabilities',
      'Multi-user support',
      'Cloud-based infrastructure',
    ],
    aiFeatures: [
      { title: 'AI-Powered Insights', desc: 'Get intelligent recommendations and insights', icon: Brain },
      { title: 'Automated Processing', desc: 'Let AI handle repetitive tasks', icon: Bot },
      { title: 'Smart Analytics', desc: 'Advanced analytics powered by AI', icon: BarChart3 },
    ],
    howItWorks: [
      { step: 1, title: 'Setup', description: 'Quick and easy setup process', icon: Settings },
      { step: 2, title: 'Configure', description: 'Customize according to your needs', icon: Workflow },
      { step: 3, title: 'Deploy', description: 'Launch and start using immediately', icon: Rocket },
      { step: 4, title: 'Optimize', description: 'Monitor and optimize performance', icon: BarChart3 },
    ],
    benefits: [
      { title: 'Time Savings', desc: 'Automate repetitive tasks', icon: Clock },
      { title: 'Cost Reduction', desc: 'Reduce operational costs', icon: DollarSign },
      { title: 'Better Results', desc: 'Achieve better outcomes', icon: Target },
      { title: 'Scalability', desc: 'Scale as you grow', icon: Rocket },
    ],
    technologies: [
      { name: 'React.js', category: 'Frontend', icon: '⚛️' },
      { name: 'Node.js', category: 'Backend', icon: '🟢' },
      { name: 'MySQL', category: 'Database', icon: '🗄️' },
      { name: 'Cloud Infrastructure', category: 'Infrastructure', icon: '☁️' },
    ],
    stats: [
      { value: '100+', label: 'Features', icon: Sparkles },
      { value: '24/7', label: 'Support', icon: Clock },
      { value: 'Cloud', label: 'Based', icon: Cloud },
      { value: 'AI', label: 'Powered', icon: Brain },
    ],
    softwareTechnologies: [
      'React.js / TypeScript (Frontend)',
      'Node.js / Express.js (Backend)',
      'MySQL / PostgreSQL (Database)',
      'REST API / Webhooks (Integration)',
      'Docker / CI/CD (DevOps)',
      'Cloud Infrastructure (AWS/Azure/GCP)',
      'Security Protocols (OAuth/JWT)',
      'Real-time Messaging (WebSockets)',
      'Monitoring & Logging (Observability)',
    ],
    aiTechnologies: [
      'Large Language Models (LLMs)',
      'Natural Language Processing (NLP)',
      'Machine Learning Models',
      'AI Chatbot Frameworks',
      'Sentiment Analysis',
      'Predictive Analytics',
    ],
    aiSaaSProductIdeas: [
      'AI Lead Generation Platform',
      'AI Cold Email Writing & Outreach Tool',
      'AI WhatsApp Marketing Automation',
      'AI Social Media Post Generator',
      'AI Ad Copy Generator (Google/Facebook Ads)',
      'AI SEO Optimization SaaS',
      'AI Landing Page Builder',
      'AI Sales Follow-Up Automation',
      'AI Customer Segmentation Platform',
      'AI Predictive Sales Forecasting',
      'AI CRM With Smart Scoring',
      'AI Chatbot for Sales & Support',
      'AI Influencer Discovery Tool',
      'AI Brand Reputation Analyzer',
      'AI Ad Performance Optimizer',
      'AI Content Writing SaaS (Blogs, Captions, Emails)',
      'AI Video Ad Creator',
      'AI Graphic Design SaaS',
      'AI Social Listening & Trend Detection Tool',
      'AI Call Center / Telecalling Bot',
    ],
    aiFeaturesForWebsite: [
      'AI Chatbot for instant customer support',
      'Voice-enabled search',
      'NLP-powered smart search',
      'AI grammar correction in forms',
      'Auto-fill suggestions for user input',
      'AI-driven personalized homepage',
      'Adaptive UI (changes based on user behavior)',
      'Smart recommendations for content/products',
      'Predictive page loading',
      'AI typing assistant in text fields',
      'Smart FAQ generator',
      'Sentiment-based support response',
      'Behaviour-based UI customization',
      'AI accessibility assistant',
      'Voice-to-text message input',
      'Auto language translation',
      'Personalized greeting & messages',
      'AI gift suggestion engine',
      'Smart popup system (triggers based on user intent)',
      'Scroll-depth prediction for dynamic UI changes',
    ],
    itServicesList: [
      `Service #${serviceNumber} in category ${category}`,
      'Related services in the same category',
      'Cross-category integrations available',
    ],
    digitalMarketingServices: [
      'SEO Optimization',
      'Social Media Marketing',
      'Content Marketing',
      'PPC Advertising',
      'Email Marketing',
      'Analytics & Reporting',
    ],
  };

  // Service-specific customizations
  const serviceCustomizations: Record<string, Partial<ServiceDetailData>> = {
    'business-crm-1': {
      title: 'WhatsApp CRM System',
      tagline: 'A professional WhatsApp CRM built to handle customer conversations, manage leads, automate follow-ups, and increase conversions.',
      description: 'A professional WhatsApp CRM built to handle customer conversations, manage leads, automate follow-ups, and increase conversions. Ideal for sales teams, support teams, freelancers, and agencies.',
      targetAudience: ['Sales Teams', 'Support Teams', 'Freelancers', 'Marketing Agencies'],
      useCases: [
        { title: 'Customer Support Automation', icon: MessageSquare, desc: 'Automate responses and manage customer inquiries efficiently' },
        { title: 'Lead Management & Tracking', icon: Target, desc: 'Organize and track leads throughout the sales funnel' },
        { title: 'Sales Pipeline Management', icon: TrendingUp, desc: 'Visualize and manage your sales process' },
        { title: 'Team Collaboration', icon: Users, desc: 'Enable multiple team members to work together seamlessly' },
      ],
      keyFeatures: [
        { title: 'Multi-agent Support', icon: Users, desc: 'Manage multiple team members and assign conversations' },
        { title: 'Lead Tagging & Classification', icon: Tag, desc: 'Organize leads with custom tags and categories' },
        { title: 'WhatsApp Broadcasting', icon: Megaphone, desc: 'Send bulk messages without saving numbers' },
        { title: 'Customer Profile & History', icon: UserCircle, desc: 'Complete customer interaction history' },
        { title: 'Sales Pipeline Dashboard', icon: BarChart3, desc: 'Visual sales funnel tracking' },
        { title: 'Template-based Replies', icon: FileText, desc: 'Quick response templates' },
        { title: 'API Integration', icon: Code, desc: 'Connect with other tools and platforms' },
      ],
      advancedFeatures: [
        'AI auto-reply engine',
        'Auto-follow-up sequence builder',
        'Webhooks for Zapier/Make integration',
        'Team performance analytics',
        'Role-based access control',
        'Auto-conversation assignment to agents',
        'Cloud backup & restore',
      ],
      aiFeatures: [
        { title: 'AI Auto-Reply Engine', desc: 'Intelligent automated responses using AI to handle common queries', icon: Bot },
        { title: 'AI Spam Detection', desc: 'Automatically detect and filter spam messages', icon: Shield },
        { title: 'Smart Lead Scoring', desc: 'AI-powered lead prioritization and scoring', icon: Target },
      ],
      softwareTechnologies: [
        'React.js (Frontend)',
        'TypeScript (Language)',
        'Node.js / Express.js (Backend)',
        'MySQL / Redis (Database)',
        'REST API / Webhooks (Integration)',
        'Docker / CI/CD (DevOps)',
        'Cloud Infrastructure (AWS/Azure/GCP)',
        'Security Protocols (OAuth/JWT)',
        'Real-time Messaging (WebSockets)',
        'Monitoring & Logging (Observability)',
      ],
      aiTechnologies: [
        'Large Language Models (LLMs) for auto-replies',
        'Natural Language Processing (NLP) for intent detection',
        'Sentiment Analysis for customer mood detection',
        'Spam Detection Algorithms',
        'Lead Scoring Models',
        'Vector Search for knowledge base retrieval',
        'Machine Learning for predictive analytics',
        'AI Chatbot Frameworks (e.g., Rasa, Dialogflow)',
      ],
      itServicesList: [
        '1. WhatsApp CRM System (Business & CRM Solutions)',
        '2. Multi-Account WhatsApp CRM (Business & CRM Solutions)',
        '3. Sales & Inventory Management System (Business & CRM Solutions)',
        '8. CRM Development (Website & Software Development Services)',
        '31. AI Chatbot Development (AI, ML & Automation Services)',
        '32. AI Automated Follow-Up Systems (AI, ML & Automation Services)',
        '33. AI Lead Generation Engine (AI, ML & Automation Services)',
        '50. AI-Based Customer Support Automation (AI, ML & Automation Services)',
        '99. AI CRM Systems (Automation, RPA & Applied AI)',
      ],
      digitalMarketingServices: [
        '21. Social Media Strategy Creation (SMM)',
        '35. Social Media Ads Setup & Optimization (SMM)',
        '40. WhatsApp & Telegram Channel Marketing (SMM)',
        '71. AI Lead Generation System Setup (AI & Automation Marketing Services)',
        '72. AI Chatbot Setup for Websites (AI & Automation Marketing Services)',
        '73. AI Sales Follow-Up Automation (AI & Automation Marketing Services)',
        '74. AI WhatsApp Marketing Automation (AI & Automation Marketing Services)',
        '78. AI CRM Integration (AI & Automation Marketing Services)',
        '91. Digital Marketing Strategy Planning (Analytics, Strategy & Consulting)',
        '99. Marketing Automation Consulting (Analytics, Strategy & Consulting)',
      ],
    },
  };

  // Merge base data with service-specific customizations
  const customization = serviceCustomizations[serviceId];
  if (customization) {
    return { ...baseData, ...customization };
  }

  return baseData;
};

