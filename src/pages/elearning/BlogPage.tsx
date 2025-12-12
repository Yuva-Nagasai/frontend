import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Tag, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import ELearningNav from '../../components/elearning/ELearningNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import { blogsAPI } from '../../utils/api';

const BlogPage = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await blogsAPI.getPublished(50);
        setBlogs(res.data.blogs || []);
      } catch (error) {
        console.error('Error loading blogs:', error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const renderTags = (post: any) => {
    const tags = Array.isArray(post.tags)
      ? post.tags
      : (() => {
          try {
            return JSON.parse(post.tags || '[]');
          } catch {
            return [];
          }
        })();
    return tags;
  };

  return (
    <>
      <SEO
        title="Blog | NanoFlows Academy"
        description="Expert insights, tutorials, and articles on automation, workflow building, integrations, and AI-powered productivity."
        keywords="academy blog, e-learning blog, automation tutorials, workflow guides, AI productivity"
      />
      <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
        <ELearningNav />
      
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/images/elearning/blog-hero.png" 
              alt="Blog"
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
                <BookOpen className="w-4 h-4" />
                Expert Insights & Tutorials
              </span>
              
              <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <span className={`bg-gradient-to-r ${
                  theme === 'dark'
                    ? 'from-electric-green to-electric-blue'
                    : 'from-accent-red to-accent-blue'
                } bg-clip-text text-transparent`}>
                  Blog
                </span>
              </h1>
              
              <p className={`text-xl mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Expert-written articles on automation, workflow building, integrations, no-code systems, and AI-powered productivity.
              </p>
            </motion.div>
          </div>
        </section>

        <section className={`py-20 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                [...Array(6)].map((_, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl animate-pulse ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
                    <div className={`h-56 rounded-xl mb-4 ${theme === 'dark' ? 'bg-dark-lighter' : 'bg-gray-200'}`} />
                    <div className={`h-4 rounded mb-2 ${theme === 'dark' ? 'bg-dark-lighter' : 'bg-gray-200'}`} />
                    <div className={`h-4 rounded w-2/3 ${theme === 'dark' ? 'bg-dark-lighter' : 'bg-gray-200'}`} />
                  </div>
                ))
              ) : blogs.length > 0 ? (
                blogs.map((post: any, idx: number) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className={`group rounded-2xl border cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-xl flex flex-col h-full ${
                      theme === 'dark'
                        ? 'bg-dark-card border-gray-800 hover:border-electric-blue/50'
                        : 'bg-white border-gray-200 hover:border-accent-red/50 shadow-md'
                    }`}
                    onClick={() => navigate(`/elearning/blog/${post.slug}`)}
                  >
                    <div className="relative">
                      {post.cover_image_url ? (
                        <img
                          src={post.cover_image_url}
                          alt={post.title}
                          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className={`w-full h-56 flex items-center justify-center text-3xl ${theme === 'dark' ? 'bg-dark-lighter text-gray-500' : 'bg-gray-100 text-gray-500'}`}>
                          📘
                        </div>
                      )}
                      <div className={`absolute inset-0 bg-gradient-to-t ${
                        theme === 'dark'
                          ? 'from-black/70 via-black/30 to-transparent'
                          : 'from-black/60 via-black/25 to-transparent'
                      }`} />
                      <span className={`absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${
                        theme === 'dark'
                          ? 'bg-electric-green/20 text-electric-green border-electric-green/30'
                          : 'bg-accent-red/10 text-accent-red border-accent-red/20'
                      }`}>
                        <BookOpen className="w-4 h-4" />
                        <span>Blog</span>
                      </span>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-sm font-semibold flex-wrap">
                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-semibold ${
                          theme === 'dark'
                            ? 'bg-electric-blue/10 text-electric-blue border border-electric-blue/20'
                            : 'bg-accent-blue/10 text-accent-blue border border-accent-blue/20'
                        }`}>
                          <Clock className="w-4 h-4" />
                          {post.read_time || 'Read time'}
                        </span>
                        {post.author && (
                          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-semibold ${
                            theme === 'dark'
                              ? 'bg-dark-lighter text-gray-200 border border-gray-700'
                              : 'bg-gray-100 text-gray-700 border border-gray-200'
                          }`}>
                            <User className="w-4 h-4" />
                            {post.author}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                          {post.title}
                        </h3>
                        <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {post.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {renderTags(post).map((tag: string, i: number) => (
                          <span
                            key={i}
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                              theme === 'dark'
                                ? 'bg-electric-blue/10 text-electric-blue border border-electric-blue/30'
                                : 'bg-accent-red/10 text-accent-red border border-accent-red/20'
                            }`}
                          >
                            <Tag size={12} />
                            {tag}
                          </span>
                        ))}
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={(e) => { e.stopPropagation(); navigate(`/elearning/blog/${post.slug}`); }}
                        className={`relative group overflow-hidden mt-auto w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                          theme === 'dark'
                            ? 'bg-gradient-to-r from-electric-green to-electric-blue text-dark-bg hover:shadow-md hover:shadow-electric-blue/25'
                            : 'bg-gradient-to-r from-accent-red to-accent-blue text-white hover:shadow-md hover:shadow-accent-red/25'
                        }`}
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Read More
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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
                  </motion.article>
                ))
              ) : (
                <div className={`p-8 rounded-2xl text-center ${theme === 'dark' ? 'bg-dark-card text-gray-300' : 'bg-white text-gray-700'}`}>
                  No blog posts yet. Check back soon.
                </div>
              )}
            </div>
          </div>
        </section>

        <section className={`py-20 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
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
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Want to{' '}
                <span className={`bg-gradient-to-r ${
                  theme === 'dark'
                    ? 'from-electric-green to-electric-blue'
                    : 'from-accent-red to-accent-blue'
                } bg-clip-text text-transparent`}>
                  Contribute?
                </span>
              </h2>
              <p className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Share your knowledge with our community. Submit your article ideas and become a guest author.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/elearning/contact')}
                className={`relative group overflow-hidden px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 mx-auto transition-all duration-300 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-electric-green to-electric-blue text-dark-bg'
                    : 'bg-gradient-to-r from-accent-red to-accent-blue text-white'
                }`}
              >
                <span className="relative z-10 flex items-center gap-2">
                Submit Article Idea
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

        <Footer variant="elearning" />
      </div>
    </>
  );
};

export default BlogPage;

