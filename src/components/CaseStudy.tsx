import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useSwipeable } from 'react-swipeable';
import { getTheme } from '../themes/theme';

type CaseStudyImage = {
  jpg: string;
  webp: string;
  avif: string;
};

const createCaseStudyImage = (id: number): CaseStudyImage => ({
  jpg: `/case${id}.jpg`,
  webp: `/case${id}.webp`,
  avif: `/case${id}.avif`,
});

const caseStudies = [
  { image: createCaseStudyImage(1), title: 'AI in Educational Skill Development', description: 'Discover how AI transforms educational skill development by personalizing learning paths, enhancing student engagement, and enabling adaptive training programs.', downloadLink: '#' },
  { image: createCaseStudyImage(2), title: 'AI in Machine Learning Solutions', description: 'Explore advanced machine learning techniques powering real-time analytics, predictive modeling, and automation that drive smarter decisions across industries.', downloadLink: '#' },
  { image: createCaseStudyImage(3), title: 'AI in Autonomous Vehicles', description: 'Learn how AI ensures real-time adaptation, situational awareness, and safety through intelligent decision-making in next-generation autonomous vehicles.', downloadLink: '#' },
  { image: createCaseStudyImage(4), title: 'AI in Business Intelligence', description: 'Boost business intelligence with AI-enabled predictive analytics, helping organizations forecast trends, optimize performance, and stay ahead competitively.', downloadLink: '#' },
  { image: createCaseStudyImage(5), title: 'AI in Predictive Maintenance', description: 'Use AI-driven predictive maintenance to minimize downtime, reduce repair costs, and improve equipment longevity by detecting failures before they occur.', downloadLink: '#' },
  { image: createCaseStudyImage(6), title: 'AI powered Cybersecurity', description: 'Empower cybersecurity with AI-based real-time threat detection, automated responses, and proactive defenses that ensure stronger digital protection.', downloadLink: '#' },
  { image: createCaseStudyImage(7), title: 'AI in Biotechnology', description: 'Discover how AI accelerates biotechnology research by predicting protein structures, optimizing drug discovery, and enhancing genomic analysis for precision medicine.', downloadLink: '#' },
];

const CaseStudy = () => {
  const { theme } = useTheme();
  const currentTheme = getTheme(theme);
  const visibleCount = 3;

  const [mounted, setMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1024);

  useEffect(() => {
    setMounted(true);
    const handleResize = () =>
      setWindowWidth(typeof window !== 'undefined' ? window.innerWidth : 1024);
    handleResize();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize, { passive: true });
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const isMobile = useMemo(() => (mounted ? windowWidth < 768 : false), [mounted, windowWidth]);

  const [currentMobileIndex, setCurrentMobileIndex] = useState(0);
  const [currentDesktopIndex, setCurrentDesktopIndex] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  const maxIndex = Math.max(0, caseStudies.length - visibleCount);
  const totalGroups = 3;
  const slidesPerGroup = Math.ceil(caseStudies.length / totalGroups);
  const activeDot = Math.floor(currentMobileIndex / slidesPerGroup);

  useEffect(() => {
    setCurrentMobileIndex((prev) => Math.min(prev, caseStudies.length - 1));
    setCurrentDesktopIndex((prev) => Math.min(prev, maxIndex));
  }, [isMobile, maxIndex]);

  const swipeHandlers = useSwipeable({
    onSwipedLeft: () => setCurrentMobileIndex((prev) => Math.min(prev + 1, caseStudies.length - 1)),
    onSwipedRight: () => setCurrentMobileIndex((prev) => Math.max(prev - 1, 0)),
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const prevSlide = useCallback(() => {
    setCurrentDesktopIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const nextSlide = useCallback(() => {
    setCurrentDesktopIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  useEffect(() => {
    if (!mounted || isMobile) return;
    const onKey = (e: { key: string }) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mounted, isMobile, prevSlide, nextSlide]);

  if (!mounted) {
    return (
      <section
        id="case-study"
        className={`py-20 w-full relative overflow-hidden ${theme === 'dark' ? 'bg-dark-bg' : 'bg-white'}`}
      >
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4 text-center">
            <span className={currentTheme.classes.headingPrimary}>Case</span>{' '}
            <span className={currentTheme.classes.headingAccent}>Study</span>
          </h2>
          <p className={`text-base max-w-xl mx-auto mb-16 font-exo text-center ${currentTheme.classes.text}`}>
            Explore detailed case studies showcasing our innovative applications and industry impact.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="case-study"
      className={`py-20 w-full relative overflow-hidden ${theme === 'dark' ? 'bg-dark-bg' : 'bg-white'}`}
    >
      <div
        className={`absolute inset-0 ${currentTheme.classes.mesh}`}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4 text-center">
          <span className={currentTheme.classes.headingPrimary}>Case</span>{' '}
          <span className={currentTheme.classes.headingAccent}>Study</span>
        </h2>

        <p className={`text-base max-w-xl mx-auto mb-16 font-exo text-center ${currentTheme.classes.text}`}>
          Explore detailed case studies showcasing our innovative applications and industry impact.
        </p>

        {isMobile ? (
          <div className="relative overflow-hidden">
            <div
              className="overflow-hidden snap-x snap-mandatory touch-pan-y w-full max-w-full"
              style={{
                width: '100%',
                WebkitOverflowScrolling: 'touch',
                willChange: 'transform',
              }}
              {...swipeHandlers}
              aria-roledescription="carousel"
              aria-label="Case studies"
            >
              <div
                className="flex transition-transform duration-500 ease-in-out w-full max-w-full gap-4"
                style={{ transform: `translateX(-${currentMobileIndex * 100}%)` }}
              >
                {caseStudies.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 box-border w-full"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${caseStudies.length}`}
                  >
                    <div
                      className={`m-0 p-3 group flex flex-col justify-between rounded-2xl transition-all duration-500 ${currentTheme.classes.card} ${currentTheme.classes.cardHover}`}
                      style={{
                        height: 'auto',
                        minHeight: '420px',
                        width: '100%',
                        backfaceVisibility: 'hidden',
                        transform: 'translateZ(0)',
                      }}
                    >
                      <picture>
                        <source srcSet={item.image.avif} type="image/avif" />
                        <source srcSet={item.image.webp} type="image/webp" />
                        <img
                          src={item.image.jpg}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          sizes="(min-width: 768px) 320px, 100vw"
                          width={640}
                          height={256}
                          className="object-cover rounded-xl mb-2 h-40 border w-full"
                        />
                      </picture>

                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          <h3 className={`text-lg font-semibold text-center mb-2 ${currentTheme.classes.title}`}>
                            {item.title}
                          </h3>

                          <p
                            className={`text-center leading-relaxed text-sm px-1 ${currentTheme.classes.text}`}
                            style={{
                              display: '-webkit-box',
                              WebkitLineClamp: 5,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {item.description}
                          </p>
                        </div>

                        <div className="flex justify-center mt-4 mb-2">
                          <a
                            href={item.downloadLink}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            onTouchStart={() => setIsPressed(true)}
                            onTouchEnd={() => setIsPressed(false)}
                            className={`inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-lg font-semibold shadow transition-all duration-300 ${
                              theme === 'dark'
                                ? isPressed
                                  ? 'scale-95 bg-electric-green/80 text-black shadow-[0_4px_10px_rgba(0,232,129,0.6)]'
                                  : 'bg-electric-green text-black hover:bg-electric-blue hover:shadow-electric-green/40'
                                : isPressed
                                  ? 'scale-95 bg-accent-red/80 text-white shadow-[0_4px_10px_rgba(235,50,50,0.6)]'
                                  : 'bg-accent-red text-white hover:bg-accent-blue hover:shadow-red-500/40'
                            }`}
                            aria-label={`Download ${item.title}`}
                          >
                            Download Case Study ⬇️
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center mt-5 space-x-2" role="tablist" aria-label="Slide navigation">
              {[...Array(totalGroups)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentMobileIndex(idx * slidesPerGroup)}
                  className={`transition-all duration-300 rounded-full ${
                    activeDot === idx
                      ? `${currentTheme.classes.dotActive} w-5 h-3`
                      : `${currentTheme.classes.dotInactive} w-3 h-3`
                  }`}
                  aria-label={`Go to section ${idx + 1}`}
                  aria-selected={activeDot === idx}
                  role="tab"
                  type="button"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden">
            {currentDesktopIndex > 0 && (
              <button
                onClick={prevSlide}
                className={`absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg z-20 focus:outline-none focus:ring ${currentTheme.classes.navButton}`}
                aria-label="Previous Slide"
                type="button"
              >
                ‹
              </button>
            )}

            <div
              className="overflow-hidden w-full max-w-full"
              style={{ WebkitOverflowScrolling: 'touch', willChange: 'transform' }}
              aria-roledescription="carousel"
              aria-label="Case studies"
            >
              <div
                className="flex transition-transform duration-500 ease-in-out w-full max-w-full"
                style={{
                  transform: `translateX(-${(100 / visibleCount) * currentDesktopIndex}%)`,
                  width: `${(100 / visibleCount) * caseStudies.length}%`,
                }}
              >
                {caseStudies.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex-shrink-0 box-border w-1/3 px-3"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${caseStudies.length}`}
                  >
                    <div
                      className={`group flex flex-col justify-between rounded-2xl p-4 transition-all duration-500 h-full ${currentTheme.classes.card} ${currentTheme.classes.cardHover}`}
                      style={{ minHeight: '440px' }}
                    >
                      <picture>
                        <source srcSet={item.image.avif} type="image/avif" />
                        <source srcSet={item.image.webp} type="image/webp" />
                        <img
                          src={item.image.jpg}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          sizes="(min-width: 1024px) 420px, (min-width: 768px) 320px, 100vw"
                          width={640}
                          height={256}
                          className="object-cover rounded-xl mb-3 h-40 border w-full"
                        />
                      </picture>

                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          <h3 className={`text-xl font-semibold text-center mb-2 ${currentTheme.classes.title}`}>
                            {item.title}
                          </h3>

                          <p
                            className={`text-center leading-relaxed px-2 ${currentTheme.classes.text}`}
                            style={{
                              display: '-webkit-box',
                              WebkitLineClamp: 4,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {item.description}
                          </p>
                        </div>

                        <div className="flex justify-center mt-6 mb-4">
                          <a
                            href={item.downloadLink}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold shadow transition-all duration-300 ${
                              theme === 'dark'
                                ? 'bg-electric-green text-black hover:bg-electric-blue hover:shadow-electric-green/40'
                                : 'bg-accent-red text-white hover:bg-accent-blue hover:shadow-red-500/40'
                            }`}
                            aria-label={`Download ${item.title}`}
                          >
                            Download Case Study ⬇️
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {currentDesktopIndex < maxIndex && (
              <button
                onClick={nextSlide}
                className={`absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg z-20 focus:outline-none focus:ring ${currentTheme.classes.navButton}`}
                aria-label="Next Slide"
                type="button"
              >
                ›
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudy;
