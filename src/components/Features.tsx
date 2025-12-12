import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Monitor,
  Settings,
  Target,
  Users,
  Award,
  ArrowRight,
  Quote,
  Briefcase,
  ShoppingCart,
  GraduationCap,
  Cloud,
  Globe,
  Film,
  Calendar,
  DollarSign,
  Shield,
  Brain,
} from 'lucide-react';
import {
  SiReact,
  SiAmazonwebservices,
  SiTensorflow,
  SiFigma,
  SiGoogle,
} from 'react-icons/si';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import WebsiteComparison from './WebsiteComparison';

type Theme = 'dark' | 'light';

// Custom OpenAI Icon Component
const OpenAIIcon: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#10A37F',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22.2819 9.8211a5.9852 5.9852 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9849 5.9849 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9849 5.9849 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.0226 8.6063V5.5724a4.4758 4.4758 0 0 1 0 8.8532v4.0017z"
      fill={color}
    />
  </svg>
);

// Custom Gemini Icon Component (Google Gemini)
const GeminiIcon: React.FC<{ className?: string; color?: string }> = ({
  className,
  color = '#4285F4',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

type ExpertiseCard = {
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  path?: string;
};

const expertiseCards: ExpertiseCard[] = [
  {
    title: 'Business & CRM Solutions',
    description: 'Comprehensive business management systems including POS, HRMS, inventory, and CRM solutions for streamlined operations.',
    icon: Briefcase,
    gradient: 'from-blue-500 to-cyan-600',
    path: '/services/business-crm',
  },
  {
    title: 'Marketplace & E-Commerce',
    description: 'Multi-vendor marketplaces, classifieds, booking portals, and e-commerce platforms to grow your online business.',
    icon: ShoppingCart,
    gradient: 'from-purple-500 to-indigo-600',
    path: '/services/marketplace-ecommerce',
  },
  {
    title: 'Education & Learning',
    description: 'LMS platforms, school management systems, online exam portals, and course selling websites for educational institutions.',
    icon: GraduationCap,
    gradient: 'from-emerald-500 to-teal-600',
    path: '/services/education-learning',
  },
  {
    title: 'SAAS Products',
    description: 'Cloud-based SaaS solutions for marketing, CRM, project management, invoicing, and automation tools.',
    icon: Cloud,
    gradient: 'from-amber-500 to-orange-600',
    path: '/services/saas-products',
  },
  {
    title: 'Portal & CMS Solutions',
    description: 'Content management systems, news portals, blogs, corporate websites, and multipurpose CMS platforms.',
    icon: Globe,
    gradient: 'from-violet-500 to-purple-600',
    path: '/services/portal-cms',
  },
  {
    title: 'Creative & Media',
    description: 'Video hosting, music streaming, photography portfolios, wedding websites, and media agency platforms.',
    icon: Film,
    gradient: 'from-pink-500 to-rose-600',
    path: '/services/creative-media',
  },
  {
    title: 'Booking & Service Websites',
    description: 'Appointment booking systems for doctors, salons, home services, fitness trainers, and service providers.',
    icon: Calendar,
    gradient: 'from-red-500 to-pink-600',
    path: '/services/booking-services',
  },
  {
    title: 'Finance & Business Tools',
    description: 'Accounting software, GST billing, inventory management, payment gateways, and financial management systems.',
    icon: DollarSign,
    gradient: 'from-green-500 to-emerald-600',
    path: '/services/finance-tools',
  },
  {
    title: 'Security & Utility Systems',
    description: 'Firewall protection, authentication systems, file management, attendance tracking, and utility management solutions.',
    icon: Shield,
    gradient: 'from-slate-500 to-gray-600',
    path: '/services/security-utility',
  },
  {
    title: 'AI & Automation Services',
    description: 'AI-powered lead generation, chatbots, WhatsApp automation, content generation, and intelligent workflow systems.',
    icon: Brain,
    gradient: 'from-cyan-500 to-blue-600',
    path: '/services/ai-automation',
  },
];

const Features: React.FC = () => {
  const { theme } = useTheme() as { theme: Theme };
  const navigate = useNavigate();
  const [showAll, setShowAll] = React.useState(false);

  const handleCardClick = (path?: string) => {
    if (path) {
      navigate(`/services?category=${path.replace('/services/', '')}#services-grid`);
    }
  };

  const displayedCards = showAll ? expertiseCards : expertiseCards.slice(0, 6);

  return (
    <section
      id="features"
      className={`py-12 px-4 sm:py-16 sm:px-6 relative overflow-hidden ${
        theme === 'dark' ? 'bg-dark-bg' : 'bg-white'
      }`}
    >
      <div
        className={`absolute inset-0 ${
          theme === 'dark' ? 'gradient-mesh' : 'gradient-mesh-light'
        }`}
      />
      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16 mt-10 sm:mt-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}
          >
            Our{' '}
            <span
              className={
                theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
              }
            >
              Expertise
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`text-base sm:text-lg font-exo max-w-xl sm:max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-800'
            }`}
          >
            Comprehensive technology solutions tailored to drive your business forward.
          </motion.p>
        </div>

        {/* Expertise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => handleCardClick(card.path)}
                className={`group relative rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-dark-card border border-gray-800 hover:border-electric-blue/50'
                    : 'bg-white border border-gray-200 hover:border-accent-red/50 shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${card.gradient} ${
                    theme === 'dark' ? 'shadow-lg shadow-electric-blue/20' : 'shadow-md'
                  }`}
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                {/* Title */}
                <h3
                  className={`text-xl sm:text-2xl font-bold mb-3 font-orbitron ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {card.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm sm:text-base mb-6 leading-relaxed ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {card.description}
                </p>

                {/* Learn More Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(card.path);
                  }}
                  className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-orbitron font-bold text-sm sm:text-base flex items-center justify-center gap-2 sm:gap-3 shadow-2xl transform hover:scale-105 transition-all duration-300 w-full ${
                    theme === 'dark'
                      ? 'bg-electric-green text-black hover:bg-electric-blue hover:shadow-electric-green/40'
                      : 'bg-accent-red text-white hover:bg-accent-blue hover:shadow-red-500/40'
                  }`}
                >
                  Learn more
                  <ArrowRight className="w-5 h-5" />
                </button>

                {/* Hover Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Show More / Show Less Button */}
        {expertiseCards.length > 6 && (
          <div className="flex justify-center mt-8 sm:mt-12">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(!showAll)}
              className={`px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-orbitron font-bold text-base sm:text-lg flex items-center justify-center gap-3 shadow-2xl transform transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-electric-green text-black hover:bg-electric-blue hover:shadow-electric-green/40'
                  : 'bg-accent-red text-white hover:bg-accent-blue hover:shadow-red-500/40'
              }`}
            >
              {showAll ? 'Show Less' : 'Show More'}
              <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
            </motion.button>
          </div>
        )}
      </div>

      {/* Powered by Modern Tech Stack Section */}
      <div className="relative mt-16 sm:mt-20">
        {/* Theme-based Banner */}
        <div
          className={`relative py-12 sm:py-16 px-4 sm:px-6 ${
            theme === 'dark'
              ? 'bg-dark-card border-t border-b border-electric-blue/20'
              : 'bg-gradient-to-br from-gray-50 to-white border-t border-b border-accent-red/20'
          }`}
        >
          <div
            className={`absolute inset-0 ${
              theme === 'dark' ? 'gradient-mesh opacity-50' : 'gradient-mesh-light opacity-30'
            }`}
          />
          <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold text-center mb-8 sm:mb-12 ${
                theme === 'dark' ? 'text-white' : 'text-black'
              }`}
            >
              Powered by{' '}
              <span
                className={
                  theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                }
              >
                Modern Tech Stack
              </span>
            </motion.h3>

            {/* Tech Logos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
              {[
                {
                  name: 'OpenAI',
                  icon: OpenAIIcon,
                  brandColor: '#10A37F',
                },
                {
                  name: 'Gemini',
                  icon: GeminiIcon,
                  brandColor: '#4285F4',
                },
                {
                  name: 'TensorFlow',
                  icon: SiTensorflow,
                  brandColor: '#FF6F00',
                },
                {
                  name: 'React',
                  icon: SiReact,
                  brandColor: '#61DAFB',
                },
                {
                  name: 'AWS',
                  icon: SiAmazonwebservices,
                  brandColor: '#FF9900',
                },
                {
                  name: 'Figma',
                  icon: SiFigma,
                  brandColor: '#F24E1E',
                },
              ].map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`group rounded-xl p-4 sm:p-6 transition-all duration-300 flex flex-col items-center justify-center gap-3 sm:gap-4 ${
                      theme === 'dark'
                        ? 'bg-dark-card/80 border border-electric-blue/20 hover:border-electric-blue/50 hover:shadow-[0_0_25px_rgba(0,240,255,0.3)]'
                        : 'bg-white border border-gray-200 hover:border-accent-red/50 shadow-lg hover:shadow-xl'
                    }`}
                  >
                    <div
                      className={`w-14 h-14 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center ${
                        theme === 'dark'
                          ? 'bg-dark-card/50 border border-electric-blue/20'
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <Icon
                        className="w-10 h-10 sm:w-12 sm:h-12"
                        style={{ color: tech.brandColor }}
                      />
                    </div>
                    <div className="text-center">
                      <p
                        className={`font-exo font-semibold text-sm sm:text-base ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}
                      >
                        {tech.name}
                      </p>
                      <p
                        className={`font-exo text-xs sm:text-sm mt-1 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        {tech.name}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Website Comparison Section */}
      <div className="relative mt-16 sm:mt-20">
        <WebsiteComparison />
      </div>

    </section>
  );
};

export default Features;
