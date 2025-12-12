import { useState, useEffect } from 'react';
import { Target, Users, Rocket, TrendingUp, ExternalLink, Handshake, Building2, Briefcase, Globe, Cloud, Database, Zap, Cpu, Code, Brain, Shield, LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { aboutAPI } from '../utils/api';

import missionImg1 from '@assets/stock_images/startup_team_brainst_4f48c7c3.jpg';
import missionImg2 from '@assets/stock_images/startup_team_brainst_7f9db598.jpg';
import visionImg1 from '@assets/stock_images/innovation_future_vi_e94969fe.jpg';
import visionImg2 from '@assets/stock_images/innovation_future_vi_40f3c8b0.jpg';
import growthImg1 from '@assets/stock_images/startup_growth_new_b_71cd8b7e.jpg';
import growthImg2 from '@assets/stock_images/startup_growth_new_b_1b713768.jpg';
import clientImg1 from '@assets/stock_images/business_partnership_bdc5a707.jpg';
import clientImg2 from '@assets/stock_images/business_partnership_63b854c7.jpg';
import clientImg3 from '@assets/stock_images/business_partnership_397bd57e.jpg';
import clientImg4 from '@assets/stock_images/business_partnership_1788a822.jpg';

import emp1 from "../assets/team-images/supraja.jpeg";
import emp2 from "../assets/team-images/akshaya.jpeg";
import emp3 from "../assets/team-images/yuva.jpeg";
import emp4 from "../assets/team-images/vinay.jpeg";
import emp5 from "../assets/team-images/manoz.jpeg";
import emp6 from "../assets/team-images/pavan.jpeg";
import emp7 from "../assets/team-images/prabhakar.jpeg";
import emp8 from "../assets/team-images/sai-canva.jpeg";
import emp9 from "../assets/team-images/sai.jpeg";
import emp10 from "../assets/team-images/siva.jpeg";
import emp11 from "../assets/team-images/siva.jpeg";
import emp12 from "../assets/team-images/siva.jpeg";
import emp13 from "../assets/team-images/siva.jpeg";

type CompanyLogoType = {
  name: string;
  logo: string;
  industry: string;
  icon: LucideIcon;
};

type SectionImage = {
  url: string;
  title?: string;
  description?: string;
  name?: string;
  role?: string;
  portfolio?: string;
};

type SectionData = {
  icon_name?: string;
  section_type?: string;
  title?: string;
  content?: string;
  images?: Array<{
    image_url?: string;
    url?: string;
    title?: string;
    description?: string;
  }>;
  team_members?: Array<{
    image_url?: string;
    url?: string;
    name?: string;
    role?: string;
    portfolio_url?: string;
    portfolio?: string;
  }>;
  company_logos?: Array<{
    icon_name?: string;
    company_name?: string;
    name?: string;
    logo_url?: string;
    logo?: string;
    industry?: string;
  }>;
};

type TransformedSection = {
  icon: LucideIcon;
  title: string;
  content: string;
  images: SectionImage[] | CompanyLogoType[];
  type: string;
};

const CompanyLogo = ({ company, theme }: { company: CompanyLogoType, theme: 'dark' | 'light' }) => {
  const [imageError, setImageError] = useState(false);
  const IconComponent = company.icon;

  return (
    <div className={`w-20 h-20 sm:w-24 sm:h-24 mb-3 rounded-lg flex items-center justify-center transition-all duration-300 ${
      theme === 'dark' ? 'bg-dark-card' : 'bg-gray-50'
    } group-hover:bg-opacity-80 relative`}>
      {!imageError ? (
        <img
          src={company.logo}
          alt={company.name}
          className="w-full h-full object-contain p-2 filter grayscale group-hover:grayscale-0 transition-all duration-300"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <IconComponent
          className={`w-10 h-10 sm:w-12 sm:h-12 transition-all duration-300 ${
            theme === 'dark'
              ? 'text-electric-blue group-hover:text-electric-green'
              : 'text-accent-red group-hover:text-red-600'
          }`}
        />
      )}
    </div>
  );
};

const About = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [sections, setSections] = useState<TransformedSection[]>([]);
  const [loading, setLoading] = useState(true);
  const fallbackSections: TransformedSection[] = [
    {
      icon: Target,
      title: 'Our Mission',
      content:
        'We design AI-native experiences that help businesses, startups, and teams reimagine how they operate and innovate. As a fresh startup with bold ambitions, every project we undertake blends cutting-edge technology, ethical AI practices, and measurable business outcomes.',
      images: [
        {
          url: missionImg1,
          title: 'Collaborative Innovation',
          description: 'Building solutions through teamwork and creative thinking.'
        },
        {
          url: missionImg2,
          title: 'Agile Development',
          description: 'Fast-paced problem solving with a startup mindset.'
        }
      ],
      type: 'mission'
    },
    {
      icon: Users,
      title: 'Our Team',
      content:
        'A 200+ person collective of learning scientists, cloud architects, storytellers, and data engineers distributed across four continents and united by an obsession with elegant problem solving.',
      images: [
        {
          url: emp1,
          name: 'Ajjada Supraja',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp2,
          name: 'Doki AKshaya',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.linkedin.com'
        },
        {
          url: emp3,
          name: 'Dunga Yuva Nagasai',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp4,
          name: ' Chitturi Vinay Bhaskar',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp5,
          name: 'Munuru Manoz Raazz',
          role: 'Graphic Designer',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp6,
          name: 'Pavan Simma',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp7,
          name: 'S V V Prabhakar',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp8,
          name: 'Saranam Naga Sai',
          role: 'Graphic Designer',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp9,
          name: 'Rongoli Sai Kumar',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp10,
          name: 'Munakala Siva',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp11,
          name: 'Pallela Lakshmi Prasanna',
          role: 'Digital Marketing',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp12,
          name: 'Munakala Siva',
          role: 'AI Vibe Coder',
          portfolio: 'https://www.behance.net'
        },
        {
          url: emp13,
          name: 'Udayagiri Sarath Chandra',
          role: 'AI Growth Marketing Lead',
          portfolio: 'https://www.behance.net'
        },
      ],
      type: 'team'
    },
    {
      icon: Rocket,
      title: 'Our Vision',
      content:
        'To become a trusted partner for businesses seeking AI-powered innovation. We envision a future where every organization can harness cutting-edge technology to transform their operations and achieve measurable success.',
      images: [
        {
          url: visionImg1,
          title: 'Future-Ready Solutions',
          description: 'Building technology that anticipates tomorrow\'s needs.'
        },
        {
          url: visionImg2,
          title: 'Innovation First',
          description: 'Pushing boundaries with creative thinking and modern tools.'
        }
      ],
      type: 'vision'
    },
    {
      icon: TrendingUp,
      title: 'Our Growth',
      content:
        'Founded just over a month ago, Nano Flows is a young startup with big dreams. We\'re rapidly building our portfolio, establishing partnerships, and creating impact from day one. Every week brings new milestones as we grow.',
      images: [
        {
          url: growthImg1,
          title: 'New Beginnings',
          description: 'Starting strong with passion and determination.'
        },
        {
          url: growthImg2,
          title: 'Building Momentum',
          description: 'Growing fast with every project and partnership.'
        }
      ],
      type: 'growth'
    },
    {
      icon: Handshake,
      title: 'Our Clients',
      content:
        'We partner with forward-thinking businesses and entrepreneurs who believe in the power of AI and digital innovation. Our early clients are helping shape who we become.',
      images: [
        {
          name: 'Tech Startups',
          logo: clientImg1,
          industry: 'Technology',
          icon: Building2
        },
        {
          name: 'Digital Agencies',
          logo: clientImg2,
          industry: 'Digital Marketing',
          icon: Briefcase
        },
        {
          name: 'SMB Partners',
          logo: clientImg3,
          industry: 'Small Business',
          icon: Shield
        },
        {
          name: 'Innovation Labs',
          logo: clientImg4,
          industry: 'Research & Development',
          icon: Globe
        }
      ],
      type: 'clients'
    }
  ];

  // Icon mapping
  const iconMap: { [key: string]: LucideIcon } = {
    Target,
    Users,
    Rocket,
    TrendingUp,
    Handshake
  };

  // Fallback icon mapping for company logos
  const logoIconMap: { [key: string]: LucideIcon } = {
    Building2, Briefcase, Globe, Cloud, Database, Zap, Cpu, Code, Brain, Shield
  };

  useEffect(() => {
    fetchSections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-rotate tabs (Mission/Team/Vision/Growth/Clients) with hover pause
  useEffect(() => {
    if (loading || sections.length === 0 || isHovered) return;
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % sections.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [loading, sections.length, isHovered]);

  const fetchSections = async () => {
    try {
      const response = await aboutAPI.getAll();
      const fetchedSections = response.data.sections || [];
      
      // Transform sections to match the expected format
      const transformedSections = fetchedSections.map((section: SectionData): TransformedSection => {
        const iconName = section.icon_name || 
          (section.section_type === 'mission' ? 'Target' :
           section.section_type === 'team' ? 'Users' :
           section.section_type === 'vision' ? 'Rocket' :
           section.section_type === 'growth' ? 'TrendingUp' :
           section.section_type === 'clients' ? 'Handshake' : 'Target');
        
        const Icon = iconMap[iconName] || Target;
        
        // Transform images
        let images: SectionImage[] | CompanyLogoType[] = [];
        if (section.images && section.images.length > 0) {
          images = section.images.map((img) => ({
            url: img.image_url || img.url || '',
            title: img.title || '',
            description: img.description || ''
          }));
        }
        
        // Transform team members
        if (section.section_type === 'team' && section.team_members) {
          images = section.team_members.map((member) => ({
            url: member.image_url || member.url || '',
            name: member.name || '',
            role: member.role || '',
            portfolio: member.portfolio_url || member.portfolio || '#'
          }));
        }
        
        // Transform company logos
        if (section.section_type === 'clients' && section.company_logos) {
          images = section.company_logos.map((logo): CompanyLogoType => {
            const iconName = logo.icon_name || 'Building2';
            const Icon = logoIconMap[iconName] || Building2;
            return {
              name: logo.company_name || logo.name || '',
              logo: logo.logo_url || logo.logo || '',
              industry: logo.industry || '',
              icon: Icon
            };
          });
        }
        
        return {
          icon: Icon,
          title: section.title || '',
          content: section.content || '',
          images: images,
          type: section.section_type || ''
        };
      });
      
      // Ensure we have all 5 sections, use defaults if missing
      const sectionTypes = ['mission', 'team', 'vision', 'growth', 'clients'];
      const finalSections = sectionTypes.map(type => {
        const found = transformedSections.find((s: TransformedSection) => s.type === type);
        return found || fallbackSections.find((s: TransformedSection) => s.type === type)!;
      });
      
      setSections(finalSections);
    } catch (error) {
      console.error('Error fetching about sections:', error);
      // Use fallback sections on error
      setSections(fallbackSections);
    } finally {
      setLoading(false);
    }
  };

  const tabs = sections;

  return (
    <section
      id="about"
      className={`py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden w-full min-h-96 sm:min-h-[28rem] ${
        theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'
      }`}
    >
      <div
        className={`absolute inset-0 ${
          theme === 'dark' ? 'gradient-mesh' : 'gradient-mesh-light'
        }`}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-orbitron font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}
          >
            About{' '}
            <span className={theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}>
              Nano Flows
            </span>
          </h2>
          <p
            className={`text-base sm:text-lg font-exo max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-800'
            }`}
          >
            Pioneering the future of digital innovation through AI-powered solutions and seamless
            user experiences
          </p>
        </div>

        {/* About NanoFlows Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16 md:mb-20 items-center">
          {/* Left Side - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="NanoFlows team working together"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <h3
              className={`text-2xl sm:text-3xl md:text-4xl font-orbitron font-bold mb-6 ${
                theme === 'dark' ? 'text-electric-green' : 'text-accent-red'
              }`}
            >
              Pioneering the Future of Intelligent Software
            </h3>
            <div className="space-y-4 mb-8">
              <p
                className={`text-base sm:text-lg font-exo leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                At Nanoflows AI Software Technologies, we bridge the gap between complex artificial intelligence and practical business applications. Founded with a vision to democratize AI, we empower organizations to automate, innovate, and scale.
              </p>
              <p
                className={`text-base sm:text-lg font-exo leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Our team of expert engineers and strategists works tirelessly to deliver custom solutions—from generative AI tools to robust enterprise platforms—ensuring you stay ahead in a rapidly evolving digital landscape.
              </p>
            </div>
            <button
              onClick={() => navigate('/how-it-works#nanoflows-ai-software-technologies')}
              className={`font-exo font-medium px-4 py-2 rounded-md transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-electric-green text-black hover:bg-electric-blue'
                  : 'bg-accent-red text-white hover:bg-accent-blue'
              }`}
            >
              Read Our Story
            </button>
          </div>
        </div>

        <div
          className={`rounded-2xl p-4 sm:p-6 md:p-8 w-full ${
            theme === 'dark'
              ? 'bg-dark-card/50 border border-electric-blue/20'
              : 'bg-white/80 shadow-xl'
          }`}
        >
          <nav
            className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6 md:mb-8 justify-center"
            role="tablist"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsHovered(true)}
            onBlurCapture={() => setIsHovered(false)}
          >
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  role="tab"
                  aria-selected={activeTab === index}
                  aria-controls={`tabpanel-${index}`}
                  className={`flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-exo font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    activeTab === index
                      ? theme === 'dark'
                        ? 'bg-electric-blue text-black glow-blue scale-105 focus:ring-electric-blue'
                        : 'bg-accent-red text-white glow-red scale-105 focus:ring-accent-red'
                      : theme === 'dark'
                      ? 'bg-dark-lighter text-gray-300 hover:bg-dark-bg focus:ring-electric-blue/50'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-accent-red/50'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span className="hidden sm:inline">{tab.title}</span>
                  <span className="sm:hidden">{tab.title.split(' ')[1] || tab.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>

          <div 
            id={`tabpanel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="max-w-5xl mx-auto w-full"
          >
            {loading ? (
              <div className="text-center py-8 min-h-48 flex items-center justify-center">
                <div className={`inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-transparent ${
                  theme === 'dark' ? 'border-electric-blue' : 'border-accent-red'
                }`}></div>
              </div>
            ) : (
              <>
                {tabs[activeTab] && tabs.length > 0 ? (
                  <>
                    <p
                      className={`text-sm sm:text-base md:text-lg font-exo leading-relaxed mb-6 sm:mb-8 text-center px-2 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-800'
                      }`}
                    >
                      {tabs[activeTab].content}
                    </p>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className={`text-base ${theme === 'dark' ? 'text-gray-400' : 'text-gray-900'}`}>
                      No content available
                    </p>
                  </div>
                )}

            {/* Scrolling Images Section */}
            <div
              className="relative w-full overflow-hidden scroll-container"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocusCapture={() => setIsHovered(true)}
              onBlurCapture={() => setIsHovered(false)}
            >
              {tabs[activeTab]?.type === 'clients' ? (
                // Company logos scrolling
                <div className="pb-4 w-full overflow-hidden">
                <div className="flex gap-3 sm:gap-4 md:gap-6 animate-scroll">
                    {((tabs[activeTab]?.images || []) as CompanyLogoType[]).map((company: CompanyLogoType, idx: number) => (
                      <div
                        key={idx}
                        className={`group relative w-56 sm:w-64 flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                          theme === 'dark' ? 'bg-dark-lighter' : 'bg-white shadow-lg'
                        }`}
                      >
                        <div className="p-6 flex flex-col items-center justify-center">
                          <CompanyLogo company={company} theme={theme} />
                          <h4 className={`font-orbitron font-bold text-base text-center mb-1 ${
                            theme === 'dark' ? 'text-white' : 'text-gray-900'
                          }`}>
                            {company.name}
                          </h4>
                          <p className={`text-xs text-center ${
                            theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                          }`}>
                            {company.industry}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : tabs[activeTab]?.type === 'team' ? (
                    // Team members with portfolio links
                <div className="pb-4 w-full overflow-hidden">
                  <div className="flex gap-3 sm:gap-4 md:gap-6 animate-scroll">
                    {((tabs[activeTab]?.images || []) as SectionImage[]).map((member: SectionImage, idx: number) => (
                      <div
                        key={idx}
                        className={`relative group w-48 sm:w-56 flex flex-col h-full min-h-[320px] rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                          theme === 'dark' ? 'bg-dark-lighter' : 'bg-white shadow-lg'
                        }`}
                      >
                        <div className="aspect-square overflow-hidden">
                          <img
                            src={member.url}
                            alt={member.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className={`flex flex-col flex-1 p-3 sm:p-4 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}>
                          <h4
                            className={`font-orbitron font-bold text-base sm:text-lg mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                            style={{
                              display: '-webkit-box',
                              WebkitLineClamp: 1,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {member.name}
                          </h4>
                          <p
                            className={`text-xs sm:text-sm mb-2 sm:mb-3 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-900'}`}
                            style={{
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              minHeight: '32px',
                            }}
                          >
                            {member.role}
                          </p>
                          <a
                            href={member.portfolio}
                            className={`mt-auto inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                              theme === 'dark' ? 'text-electric-blue hover:text-electric-green' : 'text-accent-red hover:text-red-700'
                            }`}
                          >
                            View Portfolio <ExternalLink size={12} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                  ) : (
                    // Regular images with titles and descriptions
                <div className="pb-4 w-full overflow-hidden">
                  <div className="flex gap-3 sm:gap-4 md:gap-6 animate-scroll">
                    {((tabs[activeTab]?.images || []) as SectionImage[]).map((img: SectionImage, idx: number) => (
                      <div
                        key={idx}
                        className={`relative group w-72 sm:w-80 flex-shrink-0 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                          theme === 'dark' ? 'bg-dark-lighter' : 'bg-white shadow-lg'
                        }`}
                      >
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={img.url}
                            alt={img.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                        <div className={`absolute inset-0 bg-gradient-to-t ${
                          theme === 'dark' ? 'from-black/90 via-black/50 to-transparent' : 'from-black/80 via-black/40 to-transparent'
                        } opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6`}>
                          <h4 className="text-white font-orbitron font-bold text-xl mb-2">
                            {img.title}
                          </h4>
                          <p className="text-gray-200 text-sm">
                            {img.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
