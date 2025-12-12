import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Clock, 
  Tag,
  ArrowRight,
  Zap,
  Code,
  Bot,
  Share2,
  Webhook,
  Mail,
  ShoppingCart,
  Database,
  Users,
  Target,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import ELearningNav from '../../components/elearning/ELearningNav';
import Footer from '../../components/Footer';
import { internshipsAPI } from '../../utils/api';

type Internship = {
  id: string;
  title: string;
  duration: string;
  skills_required?: string;
  learns?: string;
  tags?: string[] | string;
  icon_name?: string;
  color?: string;
  cover_image_url?: string;
};

const InternshipPage = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await internshipsAPI.getPublished(50);
        setInternships(res.data.internships || []);
      } catch (error) {
        console.error('Error loading internships:', error);
        setInternships([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);
  const handleApplySubmit = (e: any) => {
    e.preventDefault();
    setIsApplyOpen(false);
    setSelectedInternship(null);
  };

  const pageInfo = {
    title: "Internships",
    subtitle: "Hands-on Experience",
    description: "Hands-on internships designed to build real n8n workflows and automation systems."
  };

  const iconMap: Record<string, any> = {
    Zap,
    Code,
    Bot,
    Target,
    Share2,
    Webhook,
    Mail,
    ShoppingCart,
    Database,
    Users,
    Briefcase
  };

  const getIcon = (name?: string) => {
    if (!name) return Briefcase;
    return iconMap[name] || Briefcase;
  };

  const parseTags = (tags?: string[] | string) => {
    if (Array.isArray(tags)) return tags;
    if (!tags) return [];
    try { return JSON.parse(tags); } catch { return tags.split(',').map(t => t.trim()).filter(Boolean); }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <ELearningNav />
      
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/elearning/internship-hero.png" 
            alt="Internships"
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${
            theme === 'dark' 
              ? 'bg-gradient-to-b from-dark-bg/80 via-dark-bg/70 to-dark-bg' 
              : 'bg-gradient-to-b from-white/45 via-white/30 to-white/75'
          }`} />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
              theme === 'dark'
                ? 'bg-electric-green/20 text-electric-green border border-electric-green/30'
                : 'bg-accent-red/10 text-accent-red border border-accent-red/30'
            }`}>
              <Briefcase className="w-4 h-4" />
              {pageInfo.subtitle}
            </span>
            
            <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <span className={`bg-gradient-to-r ${
                theme === 'dark'
                  ? 'from-electric-green to-electric-blue'
                  : 'from-accent-red to-accent-blue'
              } bg-clip-text text-transparent`}>
                Internships
              </span>
            </h1>
            
            <p className={`text-xl mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              {pageInfo.description}
            </p>
          </motion.div>
        </div>
      </section>

      <section className={`py-20 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          {loading ? (
            <div className="grid md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className={`p-6 rounded-2xl ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} animate-pulse`}>
                  <div className={`h-32 rounded-xl ${theme === 'dark' ? 'bg-dark-lighter' : 'bg-gray-200'}`} />
                </div>
              ))}
            </div>
          ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {internships.map((internship: Internship, idx) => {
              const IconComp = getIcon(internship.icon_name);
              const tags = parseTags(internship.tags);
              return (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl flex flex-col h-full ${
                  theme === 'dark'
                    ? 'bg-dark-card border-gray-800 hover:border-electric-blue/50'
                    : 'bg-white border-gray-200 hover:border-accent-red/50 shadow-md'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${internship.color}`}>
                    <IconComp className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {internship.title}
                      </h3>
                      <span className={`flex items-center gap-1 text-sm px-3 py-1 rounded-full ${
                        theme === 'dark'
                          ? 'bg-electric-green/20 text-electric-green'
                          : 'bg-accent-red/10 text-accent-red'
                      }`}>
                        <Clock className="w-3 h-3" />
                        {internship.duration}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className={`text-xs uppercase tracking-wider mb-1 ${
                          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          Skills Required
                        </p>
                        <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                        {internship.skills_required}
                        </p>
                      </div>
                      <div>
                        <p className={`text-xs uppercase tracking-wider mb-1 ${
                          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          You Will Learn
                        </p>
                        <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                        {internship.learns}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                              theme === 'dark'
                                ? 'bg-dark-lighter text-gray-400'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            <Tag className="w-3 h-3" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setSelectedInternship(internship);
                          setIsApplyOpen(true);
                        }}
                        className={`relative group overflow-hidden px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1 transition-all duration-300 flex-shrink-0 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-r from-electric-green to-electric-blue text-dark-bg hover:shadow-md hover:shadow-electric-blue/25'
                            : 'bg-gradient-to-r from-accent-red to-accent-blue text-white hover:shadow-md hover:shadow-accent-red/25'
                        }`}
                      >
                        <span className="relative z-10 flex items-center gap-1">
                          Apply
                          <ArrowRight className="w-4 h-4" />
                        </span>
                        <div
                          className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                            theme === 'dark'
                              ? 'bg-gradient-to-r from-electric-blue to-electric-green'
                              : 'bg-gradient-to-r from-accent-blue to-accent-red'
                          }`}
                        />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );})}
          </div>
          )}
        </div>
      </section>

      <section className={`py-20 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Why Intern{' '}
                <span className={`bg-gradient-to-r ${
                  theme === 'dark'
                    ? 'from-electric-green to-electric-blue'
                    : 'from-accent-red to-accent-blue'
                } bg-clip-text text-transparent`}>
                  With Us?
                </span>
              </h2>
              <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Build real-world skills with hands-on automation projects
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Real Projects", desc: "Work on actual automation systems for real clients" },
                { title: "Mentorship", desc: "Get guidance from experienced n8n professionals" },
                { title: "Certificate", desc: "Earn a certificate upon successful completion" }
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl text-center ${
                    theme === 'dark'
                      ? 'bg-dark-bg'
                      : 'bg-gradient-to-br from-accent-red/10 to-accent-blue/10'
                  }`}
                >
                  <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {benefit.title}
                  </h3>
                  <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    {benefit.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`py-20 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`max-w-3xl mx-auto text-center p-12 rounded-3xl ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-electric-blue/20 to-electric-green/20 border border-electric-blue/30'
                : 'bg-gradient-to-br from-accent-red/10 to-accent-blue/10 border border-accent-red/30'
            }`}
          >
            <Briefcase className={`w-16 h-16 mx-auto mb-6 ${theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}`} />
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Ready to Start Your{' '}
              <span className={`bg-gradient-to-r ${
                theme === 'dark'
                  ? 'from-electric-green to-electric-blue'
                  : 'from-accent-red to-accent-blue'
              } bg-clip-text text-transparent`}>
                Automation Career?
              </span>
            </h2>
            <p className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Apply now and get hands-on experience with n8n automation systems.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/academy/signup')}
              className={`relative group overflow-hidden px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 mx-auto transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-electric-green to-electric-blue text-dark-bg'
                  : 'bg-gradient-to-r from-accent-red to-accent-blue text-white'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
              Apply for Internship
              <ArrowRight className="w-5 h-5" />
              </span>
              <div
                className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-electric-blue to-electric-green'
                    : 'bg-gradient-to-r from-accent-blue to-accent-red'
                }`}
              />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Apply popup card */}
      {isApplyOpen && selectedInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`relative w-full max-w-xl rounded-3xl p-5 md:p-6 shadow-2xl border ${
              theme === 'dark'
                ? 'bg-dark-card border-electric-blue/40'
                : 'bg-white border-gray-200'
            }`}
          >
            <button
              onClick={() => {
                setIsApplyOpen(false);
                setSelectedInternship(null);
              }}
              className={`absolute right-4 top-4 rounded-full p-1.5 text-sm ${
                theme === 'dark'
                  ? 'text-gray-400 hover:text-white hover:bg-dark-lighter'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <form onSubmit={handleApplySubmit} className="space-y-6">
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${selectedInternship.color}`}
                >
                  <selectedInternship.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h2
                    className={`text-2xl md:text-3xl font-bold mb-1 ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    Apply for this position
                  </h2>
                  <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                    {selectedInternship.title} • {selectedInternship.duration}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div>
                  <label
                    className={`block text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${
                      theme === 'dark'
                        ? 'bg-dark-bg border-gray-700 text-white focus:border-electric-blue'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-accent-blue'
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${
                      theme === 'dark'
                        ? 'bg-dark-bg border-gray-700 text-white focus:border-electric-blue'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-accent-blue'
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition ${
                      theme === 'dark'
                        ? 'bg-dark-bg border-gray-700 text-white focus:border-electric-blue'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-accent-blue'
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    Cover Letter <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    className={`w-full rounded-lg border px-3 py-2 text-sm resize-y outline-none transition ${
                      theme === 'dark'
                        ? 'bg-dark-bg border-gray-700 text-white focus:border-electric-blue'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-accent-blue'
                    }`}
                  />
                </div>

                <div>
                  <label
                    className={`block text-sm font-medium mb-1 ${
                      theme === 'dark' ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    Upload CV/Resume <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    className="block w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-gray-200"
                  />
                  <p className="mt-1 text-xs text-gray-400">
                    Allowed types: .pdf, .doc, .docx
                  </p>
                </div>

                <label className="flex items-start gap-2 text-xs">
                  <input type="checkbox" required className="mt-1" />
                  <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                    By using this form you agree with the storage and handling of your data by this
                    website. <span className="text-red-500">*</span>
                  </span>
                </label>
              </div>

              <div className="flex justify-end pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold ${
                    theme === 'dark'
                      ? 'bg-electric-green text-dark-bg hover:bg-electric-blue'
                      : 'bg-accent-red text-white hover:bg-accent-blue'
                  }`}
                >
                  Submit
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <Footer variant="elearning" />
    </div>
  );
};

export default InternshipPage;
