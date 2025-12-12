import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {
  ArrowRight,
  HelpCircle,
  MapPin,
  Database,
  TrendingUp,
  Target,
  Users,
  Rocket,
  Heart,
  Award,
  Shield,
  Headphones,
  BarChart3,
} from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const whyChooseReasons = [
  {
    icon: Award,
    title: 'Expertise You Can Trust',
    description:
      'Our team is comprised of seasoned AI specialists across machine learning, deep learning, computer vision, and natural language processing. We ship solutions that sit at the forefront of AI research.',
  },
  {
    icon: Shield,
    title: 'Customized Solutions',
    description:
      'Every organisation is unique. We design bespoke architectures tailored to your industry, regulations, and growth targets so that AI becomes your competitive edge.',
  },
  {
    icon: Headphones,
    title: 'End-to-End Support',
    description:
      'From strategy workshops and integration to deployment, training, and optimisation, our team stays embedded with yours for every milestone.',
  },
  {
    icon: BarChart3,
    title: 'Proven Track Record',
    description:
      'We have delivered measurable outcomes across multiple sectors, improving efficiency, productivity, and profitability with data-backed case studies.',
  },
];

const howItWorksServices = [
  {
    id: 1,
    title: 'Hyperlocal Discovery Automation',
    icon: MapPin,
    description: 'Empower your brand with organic lead generation, leveraging real-time reporting for genuine leads and increased foot traffic. Our modules, including store management, store locator, dealer website, product catalogue & more to generate high-intent buying leads.',
    additionalContent: [
      'Real-time store locator with GPS integration for accurate location-based searches',
      'Automated multi-language support for global market reach',
      'Advanced analytics dashboard tracking visitor behavior and conversion rates',
      'Seamless integration with CRM systems for lead management',
      'Mobile-responsive design ensuring optimal user experience across all devices',
      'Custom branding options to maintain your brand identity throughout the platform'
    ],
    image: '/images/howitworks/hyperlocal-discovery.jpg',
    cta: 'Explore Discovery',
    layout: 'left'
  },
  {
    id: 2,
    title: 'Customer Data Platform',
    icon: Database,
    description: 'Seamlessly access, integrate, consolidate, and deploy leads, dealer, inventory & customer data to propel your brand into a new era of discovery and engagement. Engage with your current customers for leads, dealers & customer data. Multi-channel, real-time, rich data - all in one place.',
    additionalContent: [
      'Unified customer profiles aggregating data from multiple touchpoints',
      'Real-time data synchronization across all integrated platforms',
      'Advanced segmentation tools for targeted marketing campaigns',
      'Data privacy compliance with GDPR, CCPA, and other regulations',
      'Custom API integrations with your existing business systems',
      'Predictive analytics for customer behavior forecasting and insights'
    ],
    image: '/images/howitworks/customer-data-platform.jpg',
    cta: 'Explore CDP',
    layout: 'right'
  },
  {
    id: 3,
    title: 'Retail Demand Generation',
    icon: TrendingUp,
    description: 'Through data, we generate data-driven insights, empowering businesses with valuable information for strategic retail demand generation. Modules like Google Ad campaign, Meta Ad campaign, market scanner & retargeting, store & more, and more to enhance engagement and conversion. Personalized communication based on customer interactions.',
    additionalContent: [
      'AI-powered campaign optimization for maximum ROI and conversion rates',
      'Cross-platform advertising management (Google, Meta, LinkedIn, and more)',
      'Dynamic retargeting campaigns based on user behavior and preferences',
      'A/B testing capabilities for continuous campaign improvement',
      'Real-time performance monitoring with actionable insights',
      'Automated budget allocation and bid management for optimal ad spend'
    ],
    image: '/images/howitworks/retail-demand-generation.jpg',
    cta: 'Get Started',
    layout: 'left'
  }
];

// Animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const featureItemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

const HowItWorks = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <Header />
      
      {/* Hero Banner Section */}
      <section className="relative pt-24 lg:pt-32 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/headers/business_workflow_pr_b2ccb316.jpg" 
            alt="Business Workflow Process" 
            className="w-full h-full object-cover"
          />
          <div
            className={`absolute inset-0 ${
              theme === 'dark' 
                ? 'bg-gradient-to-b from-dark-bg/70 via-dark-bg/55 to-dark-bg/40' 
                : 'bg-gradient-to-b from-white/45 via-white/30 to-white/70'
            }`}
          />
        </div>
        
        <div className="relative z-10 container mx-auto px-6 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 ${
                theme === 'dark' 
                  ? 'bg-electric-blue/20 text-electric-blue border border-electric-blue/30' 
                  : 'bg-accent-red/10 text-accent-red border border-accent-red/20'
              }`}
            >
              Our Process
            </motion.span>
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}>
              How It <span className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}>Works</span>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className={`text-lg sm:text-xl lg:text-2xl font-exo max-w-3xl mx-auto leading-relaxed ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Discover how we solve your business challenges with innovative solutions and streamlined processes
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="pb-16 lg:pb-24">
        <div className="container mx-auto px-6 pb-12 lg:pb-16 pt-12">

          {/* How It Works Services Section */}
          <div className="mb-16 lg:mb-24 space-y-16 lg:space-y-24">
            {howItWorksServices.map((service, index) => {
              const Icon = service.icon;
              const isReversed = service.layout === 'right';
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 xl:gap-16 items-center`}
                >
                  {/* Image Section */}
                  <motion.div 
                    className="w-full lg:w-[55%] flex justify-center"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={`rounded-2xl overflow-hidden w-full max-w-lg lg:max-w-none lg:w-full relative group ${
                      theme === 'dark' ? 'bg-dark-card' : 'bg-white'
                    } shadow-xl`}>
                      <motion.div
                        className="absolute inset-0 z-10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: theme === 'dark' 
                            ? 'linear-gradient(135deg, rgba(0,240,255,0.1) 0%, rgba(0,232,129,0.1) 100%)'
                            : 'linear-gradient(135deg, rgba(235,50,50,0.05) 0%, rgba(0,123,255,0.05) 100%)',
                          boxShadow: theme === 'dark'
                            ? '0 0 40px rgba(0,240,255,0.3)'
                            : '0 0 40px rgba(235,50,50,0.2)'
                        }}
                      />
                      <motion.img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-auto object-cover relative z-0"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>

                  {/* Content Section */}
                  <motion.div 
                    className="w-full lg:w-[45%] px-4 sm:px-0"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                  >
                    <motion.div
                      variants={itemVariants}
                      whileHover={{ 
                        scale: 1.05,
                        rotate: [0, -5, 5, 0],
                        transition: { duration: 0.5 }
                      }}
                      className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                        theme === 'dark'
                          ? 'bg-electric-blue/20 text-electric-blue shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                          : 'bg-accent-red/20 text-accent-red shadow-[0_0_20px_rgba(235,50,50,0.2)]'
                      }`}
                    >
                      <Icon size={36} />
                    </motion.div>
                    
                    <motion.h2
                      variants={itemVariants}
                      className={`text-2xl sm:text-3xl lg:text-4xl font-orbitron font-bold mb-4 text-center ${
                        theme === 'dark' ? 'text-white' : 'text-black'
                      }`}
                    >
                      {service.title}
                    </motion.h2>
                    
                    <motion.p
                      variants={itemVariants}
                      className={`text-sm sm:text-base lg:text-lg font-exo leading-relaxed mb-6 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {service.description}
                    </motion.p>
                    
                    {/* Additional Website Features */}
                    {service.additionalContent && (
                      <motion.div variants={itemVariants} className="mb-6">
                        <h4 className={`text-sm sm:text-base font-orbitron font-semibold mb-4 ${
                          theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                        }`}>
                          Key Website Features:
                        </h4>
                        <motion.ul 
                          className="space-y-3"
                          variants={containerVariants}
                        >
                          {service.additionalContent.map((item, idx) => (
                            <motion.li
                              key={idx}
                              variants={featureItemVariants}
                              whileHover={{ x: 5 }}
                              className="flex items-start gap-3"
                            >
                              <motion.div
                                animate={{
                                  scale: [1, 1.2, 1],
                                  boxShadow: theme === 'dark'
                                    ? ['0 0 0px rgba(0,232,129,0)', '0 0 10px rgba(0,232,129,0.6)', '0 0 0px rgba(0,232,129,0)']
                                    : ['0 0 0px rgba(235,50,50,0)', '0 0 10px rgba(235,50,50,0.6)', '0 0 0px rgba(235,50,50,0)']
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: idx * 0.2
                                }}
                                className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                                  theme === 'dark' ? 'bg-electric-green' : 'bg-accent-red'
                                }`}
                              />
                              <span className={`text-xs sm:text-sm lg:text-base font-exo ${
                                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                              }`}>
                                {item}
                              </span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      </motion.div>
                    )}
                    
                    <motion.button
                      variants={itemVariants}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: theme === 'dark'
                          ? '0 10px 30px rgba(0,232,129,0.4)'
                          : '0 10px 30px rgba(235,50,50,0.4)'
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('/contact')}
                      className={`px-6 sm:px-8 py-3 rounded-lg font-exo font-semibold transition-all duration-300 ${
                        theme === 'dark'
                          ? 'bg-electric-green text-black shadow-[0_4px_15px_rgba(0,232,129,0.4)]'
                          : 'bg-accent-red text-white shadow-[0_4px_15px_rgba(235,50,50,0.4)]'
                      }`}
                    >
                      {service.cta} <ArrowRight className="inline ml-2" size={20} />
                    </motion.button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>


          {/* Who We Are Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl p-8 lg:p-12 shadow-lg overflow-hidden mb-16 lg:mb-24"
          >
            <div
              className={`absolute inset-0 pointer-events-none ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-dark-card via-dark-bg to-black'
                  : 'bg-gradient-to-br from-white via-gray-50 to-slate-100'
              }`}
            />
            <div className="relative z-10 space-y-5 text-center">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-semibold tracking-wider ${
                  theme === 'dark'
                    ? 'bg-electric-blue/15 text-electric-blue border border-electric-blue/30'
                    : 'bg-accent-red/10 text-accent-red border border-accent-red/20'
                }`}
              >
                Who We Are
              </motion.span>
              <motion.h2
                id="nanoflows-ai-software-technologies"
                initial={{ opacity: 0, y: -12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-3xl sm:text-4xl lg:text-5xl font-orbitron font-bold text-center ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}
              >
                <span
                  className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}
                >
                  Nanoflows AI
                </span>{' '}
                Software Technologies
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className={`text-base sm:text-lg font-exo leading-relaxed max-w-4xl mx-auto ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Nanoflows AI Software Technologies is a leading artificial intelligence and software development company dedicated to transforming businesses through innovative AI solutions. We specialize in creating intelligent systems that drive efficiency, enhance decision-making, and unlock new opportunities for growth.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className={`text-base sm:text-lg font-exo leading-relaxed max-w-4xl mx-auto ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Our team of expert AI engineers, data scientists, and software developers work collaboratively to deliver customized solutions that meet the unique needs of each client. From machine learning models to advanced neural networks, we harness the power of AI to solve complex business challenges.
              </motion.p>
            </div>
          </motion.div>

          {/* Core Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden mb-16 lg:mb-24"
          >
            <div
              className={`absolute inset-0 ${
                theme === 'dark' ? 'bg-gradient-to-b from-dark-bg/70 to-dark-bg/60' : 'bg-gradient-to-b from-gray-50 to-white'
              }`}
            />
            <div className="relative z-10 rounded-2xl p-8 lg:p-12 shadow-lg border border-white/10 bg-white/80 dark:bg-dark-card/80 backdrop-blur-md">
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-3xl sm:text-4xl lg:text-5xl font-orbitron font-bold text-center ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}
              >
                Our{' '}
                <span className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}>
                  Core Values
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`text-base sm:text-lg font-exo text-center mt-4 mb-12 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                The principles that guide everything we do
              </motion.p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                {[
                  {
                    icon: Target,
                    title: 'Innovation',
                    description: 'Continuously pushing boundaries to deliver cutting-edge AI solutions.',
                  },
                  {
                    icon: Users,
                    title: 'Collaboration',
                    description: 'Working closely with clients to achieve their unique business goals.',
                  },
                  {
                    icon: Rocket,
                    title: 'Excellence',
                    description: 'Committed to delivering the highest quality in every project.',
                  },
                  {
                    icon: Heart,
                    title: 'Integrity',
                    description: 'Building trust through transparency and ethical practices.',
                  },
                ].map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <motion.div
                      key={value.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <motion.div
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ duration: 0.3 }}
                        className="inline-flex items-center justify-center mb-6"
                      >
                        <div
                          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-xl flex items-center justify-center ${
                            theme === 'dark'
                              ? 'bg-gradient-to-br from-electric-blue to-electric-green'
                              : 'bg-gradient-to-br from-accent-red to-accent-blue'
                          }`}
                        >
                          <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                        </div>
                      </motion.div>
                      <h3
                        className={`text-xl font-semibold mb-3 ${
                          theme === 'dark' ? 'text-white' : 'text-black'
                        }`}
                      >
                        {value.title}
                      </h3>
                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        {value.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Why Choose Nanoflows AI? */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`relative rounded-2xl p-8 lg:p-12 shadow-lg overflow-hidden mb-4 lg:mb-8 ${
              theme === 'dark' ? 'bg-dark-card' : 'bg-white'
            }`}
          >
            <div
              className={`absolute inset-0 pointer-events-none ${
                theme === 'dark' ? 'gradient-mesh opacity-20' : 'gradient-mesh-light opacity-25'
              }`}
            />
            <div className="relative z-10 text-center">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-semibold tracking-wider mb-4 ${
                  theme === 'dark'
                    ? 'bg-electric-blue/15 text-electric-blue border border-electric-blue/30'
                    : 'bg-accent-red/10 text-accent-red border border-accent-red/20'
                }`}
              >
                Built for ambitious teams
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`text-3xl sm:text-4xl lg:text-5xl font-orbitron font-bold mb-4 text-center ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Why Choose{' '}
                <span
                  className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}
                >
                  Nanoflows AI
                </span>
                ?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className={`text-base sm:text-lg font-exo max-w-3xl mx-auto ${
                  theme === 'dark' ? 'text-gray-300' : 'text-slate-600'
                }`}
              >
                We combine deep technical expertise with a collaborative product mindset so that AI adoption feels strategic, predictable, and measurable.
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                {whyChooseReasons.map((reason, index) => {
                  const Icon = reason.icon;
                  return (
                    <motion.div
                      key={reason.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={`rounded-2xl p-6 lg:p-7 ${
                        theme === 'dark'
                          ? 'bg-dark-card/70 border border-electric-blue/15'
                          : 'bg-white border border-gray-200 shadow-lg'
                      }`}
                    >
                      <div className="flex flex-col gap-4 items-center text-center">
                        <motion.div
                          whileHover={{ scale: 1.07, rotate: [0, -4, 4, 0] }}
                          transition={{ duration: 0.4 }}
                          className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                            theme === 'dark'
                              ? 'bg-electric-blue/20 text-electric-blue shadow-[0_0_20px_rgba(0,240,255,0.25)]'
                              : 'bg-accent-red/15 text-accent-red shadow-[0_0_20px_rgba(235,50,50,0.18)]'
                          }`}
                        >
                          <Icon className="w-8 h-8" />
                        </motion.div>
                        <div>
                          <h3
                            className={`text-lg font-orbitron font-semibold mb-2 ${
                              theme === 'dark' ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {reason.title}
                          </h3>
                          <p
                            className={`font-exo text-sm sm:text-base leading-relaxed ${
                              theme === 'dark' ? 'text-gray-300' : 'text-slate-600'
                            }`}
                          >
                            {reason.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HowItWorks;
