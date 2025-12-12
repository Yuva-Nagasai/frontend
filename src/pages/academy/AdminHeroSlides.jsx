import { useEffect, useMemo, useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { heroSlidesAPI, uploadAPI } from '../../utils/api.js';
import { FiPlus, FiEdit, FiTrash2, FiArrowUp, FiArrowDown, FiRefreshCw, FiArrowLeft, FiUpload } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Sun, Moon, Sliders } from 'lucide-react';

const initialForm = {
  variant: 'default',
  title: '',
  highlight: '',
  subtitle: '',
  buttonText: '',
  preHeading: '',
  heading: '',
  description: '',
  categories: '',
  primaryCtaLabel: '',
  primaryCtaRoute: '',
  secondaryCtaLabel: '',
  secondaryCtaRoute: '',
  trustBadges: '',
  backgroundImage: '',
  backgroundOverlay: '',
  servicesInput: '',
  positionOption: 'end',
  referenceSlideId: ''
};

const formatServicesField = (services = []) => {
  if (!Array.isArray(services) || services.length === 0) return '';
  return services
    .map((service) => {
      const label = service.label?.trim() || '';
      const description = service.description?.trim() || '';
      const route = service.route?.trim() || '';
      return [label, description, route].filter(Boolean).join(' | ');
    })
    .join('\n');
};

const parseServicesInput = (value) => {
  if (!value) return [];
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label = '', description = '', route = ''] = line.split('|').map((part) => part.trim());
      return {
        label,
        description,
        route
      };
    })
    .filter((service) => service.label && service.route);
};

const AdminHeroSlides = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [slides, setSlides] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formState, setFormState] = useState(initialForm);
  const [editingSlideId, setEditingSlideId] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const backgroundImageInputRef = useRef(null);

  const loadSlides = async () => {
    setIsLoading(true);
    try {
      const response = await heroSlidesAPI.getAll();
      setSlides(response.data.slides || []);
    } catch (error) {
      console.error('Failed to load hero slides', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSlides();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    setUploadingImage(true);
    try {
      const response = await uploadAPI.uploadImage(file);
      let imageUrl = response.data.url;
      
      // If URL is relative (starts with /), construct full URL
      if (imageUrl.startsWith('/')) {
        const baseUrl = import.meta.env.VITE_API_URL || window.location.origin;
        // Remove /api if present in baseUrl since /uploads is served directly
        const cleanBaseUrl = baseUrl.replace('/api', '');
        imageUrl = `${cleanBaseUrl}${imageUrl}`;
      }
      // If URL already starts with http, use it as is
      
      setFormState((prev) => ({
        ...prev,
        backgroundImage: imageUrl
      }));
    } catch (error) {
      console.error('Upload error:', error);
      alert('Error uploading image. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
    // Reset input
    e.target.value = '';
  };

  const handleVariantChange = (e) => {
    const { value } = e.target;
    setFormState((prev) => ({
      ...prev,
      variant: value
    }));
  };

  const resetForm = () => {
    setFormState(initialForm);
    setEditingSlideId(null);
    setStatusMessage('');
  };

  const formatArrayField = (value) =>
    value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

  const buildPayload = () => {
    const payload = {
      variant: formState.variant,
      backgroundImage: formState.backgroundImage || undefined,
      backgroundOverlay: formState.backgroundOverlay || undefined
    };

    if (formState.variant === 'default') {
      payload.title = formState.title;
      payload.highlight = formState.highlight;
      payload.subtitle = formState.subtitle;
      payload.buttonText = formState.buttonText;
    } else if (formState.variant === 'services') {
      payload.title = formState.title;
      payload.subtitle = formState.subtitle;
      payload.description = formState.description;
      payload.services = parseServicesInput(formState.servicesInput);
    } else {
      payload.preHeading = formState.preHeading;
      payload.heading = formState.heading;
      payload.highlight = formState.highlight;
      payload.description = formState.description;
      payload.categories = formatArrayField(formState.categories);
      payload.primaryCtaLabel = formState.primaryCtaLabel;
      payload.primaryCtaRoute = formState.primaryCtaRoute;
      payload.secondaryCtaLabel = formState.secondaryCtaLabel;
      payload.secondaryCtaRoute = formState.secondaryCtaRoute;
      payload.trustBadges = formatArrayField(formState.trustBadges);
    }

    const { positionOption, referenceSlideId } = formState;
    if (positionOption && (positionOption === 'start' || positionOption === 'end')) {
      payload.position = positionOption;
    } else if (positionOption === 'after' && referenceSlideId) {
      payload.position = 'after';
      payload.referenceSlideId = Number(referenceSlideId);
    }

    return payload;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = buildPayload();
      if (editingSlideId) {
        await heroSlidesAPI.update(editingSlideId, payload);
        setStatusMessage('Slide updated successfully.');
      } else {
        await heroSlidesAPI.create(payload);
        setStatusMessage('Slide created successfully.');
      }
      resetForm();
      loadSlides();
    } catch (error) {
      console.error('Failed to save slide', error);
      setStatusMessage('Error saving slide. Please check required fields.');
    }
  };

  const handleEdit = (slide) => {
    setEditingSlideId(slide.id);
    setFormState({
      variant: slide.variant,
      title: slide.title || '',
      highlight: slide.highlight || '',
      subtitle: slide.subtitle || '',
      buttonText: slide.buttonText || '',
      preHeading: slide.preHeading || '',
      heading: slide.heading || '',
      description: slide.description || '',
      categories: Array.isArray(slide.categories) ? slide.categories.join(', ') : '',
      primaryCtaLabel: slide.primaryCtaLabel || '',
      primaryCtaRoute: slide.primaryCtaRoute || '',
      secondaryCtaLabel: slide.secondaryCtaLabel || '',
      secondaryCtaRoute: slide.secondaryCtaRoute || '',
      trustBadges: Array.isArray(slide.trustBadges) ? slide.trustBadges.join(', ') : '',
      servicesInput: formatServicesField(slide.services),
      backgroundImage: slide.backgroundImage || '',
      backgroundOverlay: slide.backgroundOverlay || '',
      positionOption: 'end',
      referenceSlideId: ''
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this slide?')) return;
    try {
      await heroSlidesAPI.delete(id);
      loadSlides();
    } catch (error) {
      console.error('Failed to delete slide', error);
    }
  };

  const handleMove = async (id, direction) => {
    const index = slides.findIndex((slide) => slide.id === id);
    if (index === -1) return;

    const referenceSlide =
      direction === 'up' ? slides[index - 1] : slides[index + 1];

    if (!referenceSlide) return;

    try {
      await heroSlidesAPI.update(id, {
        position: direction === 'up' ? 'before' : 'after',
        referenceSlideId: referenceSlide.id
      });
      loadSlides();
    } catch (error) {
      console.error('Failed to reorder slides', error);
    }
  };

  const formHeading =
    editingSlideId !== null ? 'Update Hero Slide' : 'Create Hero Slide';

  const cardBg =
    theme === 'dark'
      ? 'bg-dark-card border border-electric-blue/20'
      : 'bg-white border border-gray-200';

  const labelClass =
    theme === 'dark' ? 'text-gray-200' : 'text-gray-700';

  return (
    <div className={`min-h-screen transition-colors duration-300 overflow-x-hidden ${theme === 'dark' ? 'bg-slate-950' : 'bg-gray-50'}`}>
      {/* Gradient Background Effects */}
      <div className={`fixed inset-0 pointer-events-none ${
        theme === 'dark' 
          ? 'bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.15),transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(16,185,129,0.10),transparent_60%)]'
          : 'bg-[radial-gradient(ellipse_at_top,_rgba(59,130,246,0.08),transparent_50%)]'
      }`} />
      <header className={`sticky top-0 z-50 border-b backdrop-blur-2xl ${
        theme === 'dark' 
          ? 'border-slate-800/50 bg-slate-950/80 shadow-2xl shadow-black/30' 
          : 'border-gray-200/80 bg-white/80 shadow-lg shadow-gray-200/50'
      }`}>
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 3 }}
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-xl ${
                  theme === 'dark'
                    ? 'from-violet-500 to-purple-600 shadow-violet-500/30'
                    : 'from-blue-500 to-indigo-600 shadow-blue-500/30'
                }`}
              >
                <Sliders className="h-7 w-7 text-white" />
              </motion.div>
              <div>
                <p className={`text-xs font-bold uppercase tracking-[0.2em] mb-0.5 ${
                  theme === 'dark' ? 'text-violet-400' : 'text-blue-600'
                }`}>
                  Admin Panel
                </p>
                <h1 className={`text-2xl font-bold tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  Hero Slides Management
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-start sm:justify-end">
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-xl transition-all ${
                  theme === 'dark'
                    ? 'bg-slate-800 hover:bg-slate-700 text-violet-400 border border-slate-700'
                    : 'bg-white hover:bg-gray-50 text-blue-600 border border-gray-200 shadow-sm'
                }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/academy/admin"
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-slate-800 border border-slate-700 text-gray-300 hover:bg-slate-700 hover:text-white'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-sm'
                  }`}
                >
                  <FiArrowLeft size={18} />
                  <span>Back to Dashboard</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">

        <div className={`rounded-2xl p-6 mb-10 ${cardBg}`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-2xl font-semibold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>{formHeading}</h2>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 rounded-full flex items-center gap-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                onClick={resetForm}
                type="button"
              >
                <FiRefreshCw /> Reset
              </button>
            </div>
          </div>

          {statusMessage && (
            <div
              className={`mb-4 rounded-xl px-4 py-3 text-sm ${
                statusMessage.includes('Error')
                  ? 'bg-red-500/10 text-red-500 border border-red-500/50'
                  : 'bg-green-500/10 text-green-400 border border-green-500/30'
              }`}
            >
              {statusMessage}
            </div>
          )}

          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div>
              <label className={`block mb-2 font-semibold ${labelClass}`}>Slide Variant</label>
              <select
                name="variant"
                value={formState.variant}
                onChange={handleVariantChange}
                className={`w-full rounded-xl border px-4 py-3 ${
                  theme === 'dark'
                    ? 'bg-dark-lighter border-gray-800 text-white'
                    : 'bg-white border-gray-200 text-gray-900'
                }`}
              >
                <option value="default">Default (Hero Intro)</option>
                <option value="showcase">Showcase (HashStudioz style)</option>
                <option value="services">Services (Capability grid)</option>
              </select>
            </div>

            {formState.variant === 'default' && (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formState.title}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                      required
                    />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Highlight</label>
                    <input
                      type="text"
                      name="highlight"
                      value={formState.highlight}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Subtitle</label>
                  <textarea
                    name="subtitle"
                    value={formState.subtitle}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                    rows={3}
                  />
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Button Text</label>
                  <input
                    type="text"
                    name="buttonText"
                    value={formState.buttonText}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  />
                </div>
              </>
            )}

            {formState.variant === 'showcase' && (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Pre Heading</label>
                    <input
                      type="text"
                      name="preHeading"
                      value={formState.preHeading}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Highlight</label>
                    <input
                      type="text"
                      name="highlight"
                      value={formState.highlight}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Heading</label>
                  <input
                    type="text"
                    name="heading"
                    value={formState.heading}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Description</label>
                  <textarea
                    name="description"
                    value={formState.description}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                    rows={3}
                  />
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Categories (comma separated)</label>
                  <input
                    type="text"
                    name="categories"
                    value={formState.categories}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Primary CTA Label</label>
                    <input
                      type="text"
                      name="primaryCtaLabel"
                      value={formState.primaryCtaLabel}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Primary CTA Route</label>
                    <input
                      type="text"
                      name="primaryCtaRoute"
                      value={formState.primaryCtaRoute}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Secondary CTA Label</label>
                    <input
                      type="text"
                      name="secondaryCtaLabel"
                      value={formState.secondaryCtaLabel}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Secondary CTA Route</label>
                    <input
                      type="text"
                      name="secondaryCtaRoute"
                      value={formState.secondaryCtaRoute}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Trust Badges (comma separated)</label>
                  <input
                    type="text"
                    name="trustBadges"
                    value={formState.trustBadges}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  />
                </div>
              </>
            )}

            {formState.variant === 'services' && (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formState.title}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                      required
                    />
                  </div>
                  <div>
                    <label className={`block mb-2 font-semibold ${labelClass}`}>Subtitle</label>
                    <input
                      type="text"
                      name="subtitle"
                      value={formState.subtitle}
                      onChange={handleInputChange}
                      className={`w-full rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                  </div>
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Description</label>
                  <textarea
                    name="description"
                    value={formState.description}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                    rows={3}
                  />
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Services (one per line: Label | Description | Route)</label>
                  <textarea
                    name="servicesInput"
                    value={formState.servicesInput}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 font-mono text-sm ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                    rows={4}
                    placeholder="Custom Development | Web, mobile & API platforms | /services#custom-development"
                  />
                  <p className={`text-xs mt-1 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    Description is optional. Leave route as a hash link or full path.
                  </p>
                </div>
              </>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className={`block mb-2 font-semibold ${labelClass}`}>Background Image URL</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      name="backgroundImage"
                      placeholder="https://files.yoursite.com/hero-bg.jpg"
                      value={formState.backgroundImage}
                      onChange={handleInputChange}
                      className={`flex-1 rounded-xl border px-4 py-3 ${
                        theme === 'dark'
                          ? 'bg-dark-lighter border-gray-800 text-white'
                          : 'bg-white border-gray-200 text-gray-900'
                      }`}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      ref={backgroundImageInputRef}
                      onChange={handleFileSelect}
                      className="hidden"
                      id="background-image-upload"
                    />
                    <label
                      htmlFor="background-image-upload"
                      className={`px-4 py-3 rounded-xl cursor-pointer transition-all flex items-center gap-2 ${
                        uploadingImage
                          ? 'opacity-50 cursor-not-allowed'
                          : theme === 'dark'
                          ? 'bg-electric-blue/20 text-electric-blue hover:bg-electric-blue/30 border border-electric-blue/30'
                          : 'bg-accent-red/20 text-accent-red hover:bg-accent-red/30 border border-accent-red/30'
                      }`}
                    >
                      {uploadingImage ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <FiUpload size={18} />
                      )}
                      Upload
                    </label>
                  </div>
                  {formState.backgroundImage && (
                    <div className="mt-2">
                      <img
                        src={formState.backgroundImage}
                        alt="Background preview"
                        className={`w-full h-32 object-cover rounded-lg border ${
                          theme === 'dark' ? 'border-gray-700' : 'border-gray-300'
                        }`}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className={`block mb-2 font-semibold ${labelClass}`}>Overlay Color</label>
                <input
                  type="text"
                  name="backgroundOverlay"
                  placeholder="rgba(0, 0, 0, 0.65)"
                  value={formState.backgroundOverlay}
                  onChange={handleInputChange}
                  className={`w-full rounded-xl border px-4 py-3 ${
                    theme === 'dark'
                      ? 'bg-dark-lighter border-gray-800 text-white'
                      : 'bg-white border-gray-200 text-gray-900'
                  }`}
                />
                <p className={`text-xs mt-1 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                }`}>Supports rgba(), hex, or CSS color tokens.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className={`block mb-2 font-semibold ${labelClass}`}>Insert Position</label>
                <select
                  name="positionOption"
                  value={formState.positionOption}
                  onChange={handleInputChange}
                  className={`w-full rounded-xl border px-4 py-3 ${
                    theme === 'dark'
                      ? 'bg-dark-lighter border-gray-800 text-white'
                      : 'bg-white border-gray-200 text-gray-900'
                  }`}
                >
                  <option value="start">Beginning of slider</option>
                  <option value="after">After another slide</option>
                  <option value="end">End of slider</option>
                </select>
              </div>
              {formState.positionOption === 'after' && (
                <div className="md:col-span-2">
                  <label className={`block mb-2 font-semibold ${labelClass}`}>Reference Slide</label>
                  <select
                    name="referenceSlideId"
                    value={formState.referenceSlideId}
                    onChange={handleInputChange}
                    className={`w-full rounded-xl border px-4 py-3 ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    }`}
                  >
                    <option value="">Select slide</option>
                    {slides.map((slide) => (
                      <option key={slide.id} value={slide.id}>
                        #{slide.orderIndex ?? slide.order_index ?? 0} · {slide.variant === 'default' ? slide.title : slide.heading}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <button
              type="submit"
              className={`mt-4 flex items-center gap-2 justify-center px-6 py-3 rounded-full font-semibold ${
                theme === 'dark'
                  ? 'bg-electric-green text-black hover:glow-green'
                  : 'bg-accent-red text-white hover:glow-red'
              }`}
            >
              <FiPlus />
              {editingSlideId ? 'Update Slide' : 'Create Slide'}
            </button>
          </form>
        </div>

        <div className="space-y-4">
          {isLoading ? (
            <div className={cardBg + ' p-6 text-center'}>Loading slides...</div>
          ) : slides.length === 0 ? (
            <div className={cardBg + ' p-6 text-center'}>
              No slides configured yet. Create your first hero slide.
            </div>
          ) : (
            slides.map((slide) => (
              <motion.div
                key={slide.id}
                layout
                className={`rounded-2xl p-6 ${cardBg}`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p
                      className={`uppercase text-xs tracking-[0.4em] font-semibold ${
                        theme === 'dark' ? 'text-electric-blue' : 'text-accent-blue'
                      }`}
                    >
                      #{slide.orderIndex ?? slide.order_index ?? 0} · {slide.variant}
                    </p>
                    <h3 className="text-2xl font-orbitron font-bold">
                      {slide.variant === 'default' ? slide.title : slide.heading}
                    </h3>
                    <p className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {slide.variant === 'default' ? slide.subtitle : slide.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="px-4 py-2 rounded-full flex items-center gap-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                      onClick={() => handleMove(slide.id, 'up')}
                      disabled={(slide.orderIndex ?? slide.order_index ?? 0) === 0}
                    >
                      <FiArrowUp /> Up
                    </button>
                    <button
                      className="px-4 py-2 rounded-full flex items-center gap-2 bg-gray-200 text-gray-800 hover:bg-gray-300"
                      onClick={() => handleMove(slide.id, 'down')}
                      disabled={(slide.orderIndex ?? slide.order_index ?? 0) === slides.length - 1}
                    >
                      <FiArrowDown /> Down
                    </button>
                    <button
                      className="px-4 py-2 rounded-full flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-400/40 hover:bg-blue-500/20"
                      onClick={() => handleEdit(slide)}
                    >
                      <FiEdit /> Edit
                    </button>
                    <button
                      className="px-4 py-2 rounded-full flex items-center gap-2 bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20"
                      onClick={() => handleDelete(slide.id)}
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminHeroSlides;

