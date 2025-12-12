import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { instructorsAPI, uploadAPI } from '../../utils/api';
import { useTheme } from '../../context/ThemeContext';
import { FiEdit, FiTrash2, FiSearch, FiArrowLeft, FiPlus, FiSave, FiX, FiUpload, FiUser } from 'react-icons/fi';
import { Sun, Moon, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from '../../components/Modal';

const AdminInstructorsManagement = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingInstructor, setEditingInstructor] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const imageInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    occupation: '',
    role: '',
    description: '',
    image_url: '',
    email: '',
    linkedin_url: '',
    active: true
  });
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    fetchInstructors();
  }, []);

  const fetchInstructors = async () => {
    try {
      const response = await instructorsAPI.getAll();
      setInstructors(response.data.instructors || []);
    } catch (error) {
      console.error('Error fetching instructors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (instructor) => {
    setEditingInstructor(instructor);
    setFormData({
      name: instructor.name || '',
      occupation: instructor.occupation || '',
      role: instructor.role || '',
      description: instructor.description || '',
      image_url: instructor.image_url || '',
      email: instructor.email || '',
      linkedin_url: instructor.linkedin_url || '',
      active: instructor.active !== undefined ? instructor.active : true
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (!formData.name.trim()) {
        alert('Name is required.');
        return;
      }

      // Log the full form data being submitted
      console.log('=== SAVING INSTRUCTOR ===');
      console.log('Editing existing:', !!editingInstructor);
      console.log('Form data:', JSON.stringify(formData, null, 2));
      console.log('image_url value:', formData.image_url);
      console.log('image_url type:', typeof formData.image_url);
      console.log('image_url length:', formData.image_url?.length);

      if (editingInstructor) {
        console.log('Updating instructor ID:', editingInstructor.id);
        await instructorsAPI.update(editingInstructor.id, formData);
      } else {
        console.log('Creating new instructor');
        await instructorsAPI.create(formData);
      }
      
      setEditingInstructor(null);
      setShowModal(false);
      setFormData({
        name: '',
        occupation: '',
        role: '',
        description: '',
        image_url: '',
        email: '',
        linkedin_url: '',
        active: true
      });
      fetchInstructors();
      alert('Instructor saved successfully!');
    } catch (error) {
      console.error('Error saving instructor:', error?.response?.data || error);
      const apiMessage = error?.response?.data?.error || 'Error saving instructor';
      alert(apiMessage);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this instructor?')) return;

    try {
      await instructorsAPI.delete(id);
      fetchInstructors();
      alert('Instructor deleted successfully!');
    } catch (error) {
      console.error('Error deleting instructor:', error);
      alert('Error deleting instructor');
    }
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
        const cleanBaseUrl = baseUrl.replace('/api', '');
        imageUrl = `${cleanBaseUrl}${imageUrl}`;
      }
      
      setFormData((prev) => ({
        ...prev,
        image_url: imageUrl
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
    e.target.value = '';
  };

  const filteredInstructors = instructors.filter(instructor => {
    return instructor.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
           instructor.occupation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
           instructor.role?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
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
                <User className="h-7 w-7 text-white" />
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
                  Instructors Management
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

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={`text-2xl font-bold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Manage Instructors
            </h2>
            <p className={`text-sm mt-1 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Create and manage instructor profiles for courses
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`relative flex-1 sm:flex-initial ${
              theme === 'dark' ? 'bg-dark-lighter' : 'bg-white'
            } rounded-xl border ${
              theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
            }`}>
              <FiSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-800'
              }`} size={18} />
              <input
                type="text"
                placeholder="Search instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-transparent border-0 focus:outline-none ${
                  theme === 'dark' ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
                }`}
              />
            </div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => {
                  setEditingInstructor(null);
                  setShowModal(true);
                  setFormData({
                    name: '',
                    occupation: '',
                    role: '',
                    description: '',
                    image_url: '',
                    email: '',
                    linkedin_url: '',
                    active: true
                  });
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all shadow-lg ${
                  theme === 'dark'
                    ? 'bg-electric-green text-black hover:bg-electric-blue shadow-electric-green/20'
                    : 'bg-accent-red text-white hover:bg-accent-blue shadow-accent-red/20'
                }`}
              >
                <FiPlus size={18} />
                Create New Instructor
              </button>
            </motion.div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className={`inline-block animate-spin rounded-full h-12 w-12 border-4 border-t-transparent ${
              theme === 'dark' ? 'border-electric-blue' : 'border-accent-red'
            }`}></div>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredInstructors.length === 0 ? (
              <div className={`text-center py-20 rounded-2xl ${
                theme === 'dark' ? 'bg-dark-card' : 'bg-white'
              }`}>
                <p className={`text-lg ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-900'
                }`}>
                  No instructors found. Create your first instructor!
                </p>
              </div>
            ) : (
              filteredInstructors.map((instructor) => (
                <motion.div
                  key={instructor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl p-6 border transition-all ${
                    theme === 'dark'
                      ? 'bg-dark-card border-gray-800 hover:border-electric-blue/50'
                      : 'bg-white border-gray-200 hover:border-accent-red/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${
                        theme === 'dark' ? 'bg-electric-blue/20' : 'bg-accent-red/20'
                      }`}>
                        <FiUser className={`${
                          theme === 'dark' ? 'text-electric-blue' : 'text-accent-red'
                        }`} size={24} />
                      </div>
                      <div>
                        <h3 className={`text-xl font-bold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                          {instructor.name}
                        </h3>
                        <p className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {instructor.occupation || instructor.role || 'Instructor'}
                          {instructor.active ? ' • Active' : ' • Inactive'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(instructor)}
                        className={`p-2 rounded-lg transition-all ${
                          theme === 'dark'
                            ? 'bg-dark-lighter hover:bg-electric-blue/20 text-electric-blue'
                            : 'bg-gray-100 hover:bg-accent-red/20 text-accent-red'
                        }`}
                      >
                        <FiEdit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(instructor.id)}
                        className={`p-2 rounded-lg transition-all ${
                          theme === 'dark'
                            ? 'bg-dark-lighter hover:bg-red-500/20 text-red-400'
                            : 'bg-gray-100 hover:bg-red-500/20 text-red-600'
                        }`}
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </div>
                  {instructor.description && (
                    <p className={`text-sm mb-4 line-clamp-2 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-800'
                    }`}>
                      {instructor.description}
                    </p>
                  )}
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* Create/Edit Modal */}
        <AnimatePresence>
          {showModal && (
            <Modal
              isOpen={showModal}
              onClose={() => {
                setEditingInstructor(null);
                setShowModal(false);
                setFormData({
                  name: '',
                  occupation: '',
                  role: '',
                  description: '',
                  image_url: '',
                  email: '',
                  linkedin_url: '',
                  active: true
                });
              }}
              title={editingInstructor ? 'Edit Instructor' : 'Create Instructor'}
              size="sm"
            >
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    } focus:outline-none focus:ring-2 ${
                      theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                    }`}
                    placeholder="Instructor name"
                    required
                  />
                </div>

                {/* Occupation */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Occupation / Role
                  </label>
                  <input
                    type="text"
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    } focus:outline-none focus:ring-2 ${
                      theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                    }`}
                    placeholder="e.g., Senior Developer & Educator"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    } focus:outline-none focus:ring-2 ${
                      theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                    }`}
                    placeholder="Instructor bio and experience..."
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Profile Image
                  </label>
                  <div className="space-y-3">
                    {/* Image Preview */}
                    {formData.image_url && (
                      <div className={`relative w-full h-40 rounded-lg overflow-hidden border-2 ${
                        theme === 'dark' ? 'border-gray-700' : 'border-gray-300'
                      }`}>
                        <img
                          src={formData.image_url}
                          alt="Instructor Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, image_url: '' })}
                          className={`absolute top-2 right-2 p-1.5 rounded-lg ${
                            theme === 'dark'
                              ? 'bg-red-500/80 hover:bg-red-600'
                              : 'bg-red-500/80 hover:bg-red-600'
                          } text-white`}
                        >
                          <FiX size={18} />
                        </button>
                      </div>
                    )}
                    
                    {/* Upload Area */}
                    <input
                      type="file"
                      accept="image/*"
                      ref={imageInputRef}
                      onChange={handleFileSelect}
                      className="hidden"
                      id="instructor-image-upload"
                    />
                    <label
                      htmlFor="instructor-image-upload"
                      className={`flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                        uploadingImage
                          ? 'opacity-50 cursor-not-allowed'
                          : theme === 'dark'
                          ? 'border-electric-blue/30 hover:border-electric-blue bg-electric-blue/5 hover:bg-electric-blue/10'
                          : 'border-accent-red/30 hover:border-accent-red bg-accent-red/5 hover:bg-accent-red/10'
                      }`}
                    >
                      {uploadingImage ? (
                        <>
                          <div className={`w-6 h-6 border-3 border-current border-t-transparent rounded-full animate-spin ${
                            theme === 'dark' ? 'text-electric-blue' : 'text-accent-red'
                          }`}></div>
                          <span className={`text-sm font-medium ${
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                          }`}>Uploading image...</span>
                        </>
                      ) : (
                        <>
                          <FiUpload className={`${
                            theme === 'dark' ? 'text-electric-blue' : 'text-accent-red'
                          }`} size={24} />
                          <div className="text-center">
                            <p className={`text-sm font-medium ${
                              theme === 'dark' ? 'text-white' : 'text-gray-900'
                            }`}>
                              Click to upload image
                            </p>
                            <p className={`text-xs ${
                              theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                            }`}>
                              JPG, PNG, GIF up to 10MB
                            </p>
                          </div>
                        </>
                      )}
                    </label>
                    
                    {/* Or enter URL */}
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.image_url}
                        onChange={(e) => {
                          const newUrl = e.target.value;
                          console.log('Image URL input changed:', newUrl);
                          setFormData({ ...formData, image_url: newUrl });
                        }}
                        placeholder="Or paste image URL here..."
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm ${
                          theme === 'dark'
                            ? 'bg-dark-lighter border-gray-800 text-white placeholder-gray-500'
                            : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
                        } focus:outline-none focus:ring-2 ${
                          theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Email (Gmail)
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    } focus:outline-none focus:ring-2 ${
                      theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                    }`}
                    placeholder="instructor@example.com"
                  />
                </div>

                {/* LinkedIn */}
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin_url}
                    onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-xl border ${
                      theme === 'dark'
                        ? 'bg-dark-lighter border-gray-800 text-white'
                        : 'bg-white border-gray-200 text-gray-900'
                    } focus:outline-none focus:ring-2 ${
                      theme === 'dark' ? 'focus:ring-electric-blue' : 'focus:ring-accent-red'
                    }`}
                    placeholder="https://linkedin.com/in/instructor"
                  />
                </div>

                {/* Active Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.active}
                    onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                    className="w-5 h-5 rounded"
                  />
                  <label className={`text-sm font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    Active (visible on website)
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <button
                      onClick={handleSave}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all shadow-lg ${
                        theme === 'dark'
                          ? 'bg-electric-green text-black hover:bg-electric-blue shadow-electric-green/20'
                          : 'bg-accent-red text-white hover:bg-accent-blue shadow-accent-red/20'
                      }`}
                    >
                      <FiSave size={18} />
                      Save Instructor
                    </button>
                  </motion.div>
                  <button
                    onClick={() => {
                      setEditingInstructor(null);
                      setShowModal(false);
                      setFormData({
                        name: '',
                        occupation: '',
                        role: '',
                        description: '',
                        image_url: '',
                        email: '',
                        linkedin_url: '',
                        active: true
                      });
                    }}
                    className={`px-6 py-3 rounded-xl font-semibold border-2 transition-all ${
                      theme === 'dark'
                        ? 'border-gray-700 text-gray-300 hover:bg-gray-800'
                        : 'border-gray-300 text-gray-800 hover:bg-gray-100'
                    }`}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </Modal>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminInstructorsManagement;

