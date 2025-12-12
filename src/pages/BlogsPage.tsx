import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Tag,
  ArrowRight,
  Zap,
  Code,
  Bot,
  Lightbulb,
  Image as ImageIcon,
  Mic,
  Sparkles,
  TrendingUp,
  Share2,
  Brain,
  Rocket,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import AIChat from '../components/AIChat';
import heroImage from '@assets/stock_images/modern_technology_la_19369a20.jpg';
import aiWritingImg from '@assets/stock_images/ai_writing_content_c_ef767151.jpg';
import aiImageGenImg from '@assets/stock_images/ai_image_generation__e1b4e05c.jpg';
import aiCodeImg from '@assets/stock_images/ai_code_programming__824407cd.jpg';
import aiVoiceImg from '@assets/stock_images/ai_voice_audio_podca_aa7fac5a.jpg';
import aiWorkflowImg from '@assets/stock_images/ai_automation_workfl_ed1904f8.jpg';
import aiRoiImg from '@assets/stock_images/ai_business_roi_anal_a9fd45fd.jpg';
import aiComparisonImg from '@assets/stock_images/ai_tools_comparison__91b79ac1.jpg';
import aiContentCreatorImg from '@assets/stock_images/ai_content_creator_s_cfb13eef.jpg';
import aiEthicsImg from '@assets/stock_images/ai_ethics_privacy_da_282a7570.jpg';
import aiBeginnerImg from '@assets/stock_images/ai_beginner_learning_68f76cda.jpg';
import aiDataAnalysisImg from '@assets/stock_images/ai_data_analysis_bus_5680f0b3.jpg';
import aiFutureTrendsImg from '@assets/stock_images/ai_future_technology_29a3f3b7.jpg';

const BlogsPage = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  const pageInfo = {
    title: 'NanoFlows Blog',
    subtitle: 'Expert Insights & Guides',
    description:
      'Discover the latest AI tools, learn best practices, and stay ahead with expert-written articles on artificial intelligence, automation, and productivity.',
  };

  const blogPosts = [
    {
      id: 1,
      title: 'The Ultimate Guide to AI Writing Tools in 2025',
      summary:
        'Explore the best AI writing assistants that can help you create compelling content, improve your writing style, and boost productivity. Compare features, pricing, and use cases.',
      tags: ['AI Writing', 'Productivity', 'Content Creation'],
      icon: BookOpen,
      readTime: '12 min read',
      color: 'from-blue-500 to-cyan-500',
      image: aiWritingImg,
    },
    {
      id: 2,
      title: 'Top 10 AI Image Generation Tools You Need to Know',
      summary:
        'From DALL-E to Midjourney, discover the most powerful AI image generators that are revolutionizing design, marketing, and creative workflows. Learn which tool fits your needs.',
      tags: ['Image Generation', 'Design', 'AI Art'],
      icon: ImageIcon,
      readTime: '15 min read',
      color: 'from-pink-500 to-rose-500',
      image: aiImageGenImg,
    },
    {
      id: 3,
      title: 'How to Choose the Right AI Code Assistant for Your Workflow',
      summary:
        'Compare GitHub Copilot, ChatGPT, and other AI coding tools. Learn how to integrate AI assistants into your development process and maximize your coding efficiency.',
      tags: ['Coding', 'Developer Tools', 'AI Assistants'],
      icon: Code,
      readTime: '14 min read',
      color: 'from-amber-500 to-orange-500',
      image: aiCodeImg,
    },
    {
      id: 4,
      title: 'Unlocking Productivity: AI Voice Tools for Podcasts & Content',
      summary:
        'See how AI voice tools can speed up podcast production, voiceovers, and audio content creation while keeping quality high and costs low.',
      tags: ['Audio', 'Voice', 'Podcasts'],
      icon: Mic,
      readTime: '11 min read',
      color: 'from-purple-500 to-indigo-500',
      image: aiVoiceImg,
    },
    {
      id: 5,
      title: 'Building an Automated Workflow with AI in 7 Steps',
      summary:
        'A practical framework to design, build, and launch AI-powered automations that integrate with your existing tools and processes.',
      tags: ['Automation', 'Workflow', 'Playbooks'],
      icon: Bot,
      readTime: '13 min read',
      color: 'from-emerald-500 to-teal-500',
      image: aiWorkflowImg,
    },
    {
      id: 6,
      title: 'Measuring ROI for AI Projects: Metrics That Matter',
      summary:
        'Learn how to quantify the business impact of AI initiatives, from productivity gains to revenue uplift, with practical KPI templates.',
      tags: ['ROI', 'Analytics', 'Strategy'],
      icon: TrendingUp,
      readTime: '10 min read',
      color: 'from-amber-500 to-lime-500',
      image: aiRoiImg,
    },
    {
      id: 7,
      title: 'AI Tool Showdown: Comparing the Top Platforms for 2025',
      summary:
        'Side-by-side comparison of leading AI platforms across features, pricing, ecosystems, and best-fit use cases.',
      tags: ['Comparison', 'Platforms', 'Buyers Guide'],
      icon: Share2,
      readTime: '16 min read',
      color: 'from-cyan-500 to-sky-500',
      image: aiComparisonImg,
    },
    {
      id: 8,
      title: 'Content Creation at Scale: AI Templates That Work',
      summary:
        'Ready-to-use templates and workflows for scaling content production with AI while keeping brand voice consistent.',
      tags: ['Content', 'Templates', 'Scale'],
      icon: Lightbulb,
      readTime: '9 min read',
      color: 'from-fuchsia-500 to-purple-500',
      image: aiContentCreatorImg,
    },
    {
      id: 9,
      title: 'AI Ethics & Privacy: Building Responsible Systems',
      summary:
        'Guidelines to ensure your AI deployments are ethical, privacy-first, and compliant with emerging regulations.',
      tags: ['Ethics', 'Privacy', 'Compliance'],
      icon: Brain,
      readTime: '12 min read',
      color: 'from-slate-500 to-gray-700',
      image: aiEthicsImg,
    },
    {
      id: 10,
      title: 'Beginner’s Guide: Getting Started with AI for Business',
      summary:
        'A simple primer for non-technical teams to adopt AI, pick first projects, and build internal capability without heavy lift.',
      tags: ['Beginner', 'Business', 'Onboarding'],
      icon: Rocket,
      readTime: '8 min read',
      color: 'from-indigo-500 to-blue-500',
      image: aiBeginnerImg,
    },
    {
      id: 11,
      title: 'Data to Decisions: AI Analytics Playbook',
      summary:
        'Turn raw data into decisions with AI analytics stacks. Covers data prep, modeling options, visualization, and rollout.',
      tags: ['Analytics', 'Data', 'Visualization'],
      icon: Zap,
      readTime: '15 min read',
      color: 'from-orange-500 to-red-500',
      image: aiDataAnalysisImg,
    },
    {
      id: 12,
      title: 'Future of AI: 2025 Trends You Should Prepare For',
      summary:
        'Key AI trends shaping 2025—from multimodal models to on-device AI—and how to future-proof your roadmap.',
      tags: ['Trends', 'Strategy', 'Roadmap'],
      icon: Lightbulb,
      readTime: '10 min read',
      color: 'from-green-500 to-emerald-500',
      image: aiFutureTrendsImg,
    },
  ];

  return (
    <>
      <SEO
        title="Blog | NanoFlows"
        description="Expert insights, guides, and best practices on AI tools, automation, and productivity from the NanoFlows team."
        keywords="AI blog, automation guides, AI tools, productivity, NanoFlows blog"
      />
      <Header />
      <div className={`min-h-screen ${theme === 'dark' ? 'bg-[#050915]' : 'bg-white'}`}>
        <section className="relative overflow-hidden py-16 md:py-24">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Tech backdrop"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className={`absolute inset-0 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-dark-bg/70 via-dark-bg/50 to-transparent'
                  : 'bg-gradient-to-r from-white/60 via-white/45 to-transparent'
              }`}
            />
          </div>
          <div
            className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 ${
              theme === 'dark' ? 'bg-electric-blue' : 'bg-accent-red'
            }`}
          />

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
                  theme === 'dark'
                    ? 'bg-electric-green/20 text-electric-green border border-electric-green/30'
                    : 'bg-accent-red/10 text-accent-red border border-accent-red/30'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                {pageInfo.subtitle}
              </motion.div>

              <h1
                className={`text-4xl md:text-6xl font-bold mb-6 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                <span
                  className={`bg-gradient-to-r ${
                    theme === 'dark'
                      ? 'from-electric-green to-electric-blue'
                      : 'from-accent-red to-accent-blue'
                  } bg-clip-text text-transparent`}
                >
                  {pageInfo.title}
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post, idx) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`group rounded-2xl border cursor-pointer transition-all duration-300 overflow-hidden hover:shadow-xl flex flex-col h-full ${
                    theme === 'dark'
                      ? 'bg-dark-card border-gray-800 hover:border-electric-blue/50'
                      : 'bg-white border-gray-200 hover:border-accent-red/50 shadow-md'
                  }`}
                  onClick={() => navigate('/contact')}
                >
                  {post.image && (
                    <div className="relative h-40 md:h-44 w-full overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${post.color} shadow-lg`}
                        >
                          <post.icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <span
                        className={`absolute top-3 right-3 inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-full backdrop-blur-sm ${
                          theme === 'dark' ? 'bg-black/60 text-gray-200' : 'bg-white/80 text-gray-800'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-1">
                    <h3
                      className={`text-xl font-bold mb-3 transition-colors line-clamp-2 min-h-[3.5rem] ${
                        theme === 'dark'
                          ? 'text-white group-hover:text-electric-green'
                          : 'text-gray-900 group-hover:text-accent-red'
                      }`}
                      style={{ fontFamily: 'Orbitron, sans-serif' }}
                    >
                      {post.title}
                    </h3>

                    <p
                      className={`mb-4 text-sm leading-relaxed line-clamp-3 min-h-[4.5rem] flex-shrink-0 ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {post.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4 min-h-[2rem] flex-shrink-0">
                      {post.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                            theme === 'dark'
                              ? 'bg-dark-lighter text-gray-400 border border-gray-700'
                              : 'bg-gray-100 text-gray-600 border border-gray-200'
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
              ))}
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
              <Sparkles
                className={`w-12 h-12 mx-auto mb-6 ${
                  theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
                }`}
              />
              <h2
                className={`text-3xl md:text-4xl font-bold mb-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                Want to{' '}
                <span
                  className={`bg-gradient-to-r ${
                    theme === 'dark'
                      ? 'from-electric-green to-electric-blue'
                      : 'from-accent-red to-accent-blue'
                  } bg-clip-text text-transparent`}
                >
                  Contribute?
                </span>
              </h2>
              <p className={`text-lg mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                Share your AI expertise with our community. Submit your article ideas and become a guest author on our blog.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/contact')}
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

        <Footer />
        <AIChat />
      </div>
    </>
  );
};

export default BlogsPage;

