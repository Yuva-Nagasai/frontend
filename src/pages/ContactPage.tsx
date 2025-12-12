import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import Header from '../components/Header';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SocialMediaBar from '../components/SocialMediaBar';

const ContactPage = () => {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen flex flex-col ${theme === 'dark' ? 'bg-dark-bg' : 'bg-white'}`}>
      <Header />
      <main className="flex-1 pt-24 lg:pt-32">
        {/* Hero Section with Header Image */}
        <section className={`relative py-12 sm:py-16 md:py-20 overflow-hidden ${
          theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'
        }`}>
          <div className="absolute inset-0">
            <img 
              src="/images/contact-hero.jpg" 
              alt="Contact Us"
              className="w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 ${
                theme === 'dark' 
                  ? 'bg-gradient-to-b from-dark-bg/70 via-dark-bg/55 to-dark-bg/40' 
                  : 'bg-gradient-to-b from-white/45 via-white/30 to-white/75'
              }`}
            />
          </div>
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6 backdrop-blur-sm ${
                theme === 'dark' ? 'border-electric-blue/30 bg-electric-blue/10' : 'border-accent-red/30 bg-accent-red/10'
              }`}>
                <Mail className={`w-5 h-5 ${theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}`} />
                <span className={`font-semibold ${theme === 'dark' ? 'text-electric-blue' : 'text-accent-red'}`}>
                  Contact Us
                </span>
              </div>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-6 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                Get in{' '}
                <span className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}>
                  Touch
                </span>
              </h1>
              <p className={`text-lg sm:text-xl md:text-2xl mb-8 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Have questions or ready to start your project? Our team is here to help you 
                transform your business with innovative solutions.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="space-y-8">
          <div className="flex justify-center px-4 sm:px-6">
            <SocialMediaBar />
          </div>
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
