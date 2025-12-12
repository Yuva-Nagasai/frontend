import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Tag, User, BookOpen } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import ELearningNav from '../../components/elearning/ELearningNav';
import Footer from '../../components/Footer';
import SEO from '../../components/SEO';
import { blogsAPI } from '../../utils/api';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await blogsAPI.getBySlug(slug);
        setBlog(res.data.blog);
      } catch (err) {
        console.error('Error loading blog:', err);
        setError('Blog not found');
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchBlog();
  }, [slug]);

  const renderTags = () => {
    if (!blog?.tags) return null;
    const tags = Array.isArray(blog.tags) ? blog.tags : (() => {
      try { return JSON.parse(blog.tags); } catch (e) { return []; }
    })();
    return tags.length ? (
      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
              theme === 'dark'
                ? 'bg-electric-blue/10 text-electric-blue border border-electric-blue/20'
                : 'bg-accent-red/10 text-accent-red border border-accent-red/20'
            }`}
          >
            <Tag className="w-3 h-3" />
            {tag}
          </span>
        ))}
      </div>
    ) : null;
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'}`}>
      <SEO
        title={blog ? `${blog.title} | Blog` : 'Blog'}
        description={blog?.summary || 'Read our latest blog post'}
      />
      <ELearningNav />

      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-semibold ${
              theme === 'dark'
                ? 'border-gray-700 text-gray-200 hover:bg-gray-800'
                : 'border-gray-200 text-gray-800 hover:bg-gray-100'
            }`}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>

        {loading ? (
          <div className="container mx-auto px-4 lg:px-8 py-16">
            <div className={`h-10 w-48 rounded-lg mb-4 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`} />
            <div className={`h-6 w-64 rounded-lg mb-2 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`} />
            <div className={`h-6 w-40 rounded-lg mb-6 ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`} />
            <div className={`h-64 rounded-2xl ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`} />
          </div>
        ) : error ? (
          <div className="container mx-auto px-4 lg:px-8 py-16">
            <div className={`p-10 rounded-2xl text-center ${theme === 'dark' ? 'bg-dark-card text-gray-300' : 'bg-white text-gray-800'}`}>
              {error}
            </div>
          </div>
        ) : blog ? (
          <div className="container mx-auto px-4 lg:px-8 py-10 space-y-8">
            <div className="space-y-4">
              <span className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full ${
                theme === 'dark' ? 'bg-electric-green/15 text-electric-green' : 'bg-accent-red/10 text-accent-red'
              }`}>
                <BookOpen className="w-4 h-4" />
                Blog
              </span>
              <h1 className={`text-3xl md:text-4xl font-bold leading-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{blog.title}</h1>
              <div className={`flex flex-wrap items-center gap-4 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <span className="inline-flex items-center gap-2"><User className="w-4 h-4" /> {blog.author || 'Admin'}</span>
                {blog.read_time && <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4" /> {blog.read_time}</span>}
                <span>{new Date(blog.created_at).toLocaleDateString()}</span>
              </div>
              {renderTags()}
            </div>

            {blog.cover_image_url && (
              <div className="rounded-3xl overflow-hidden border"
                style={{ borderColor: theme === 'dark' ? '#1f2937' : '#e5e7eb' }}>
                <img
                  src={blog.cover_image_url}
                  alt={blog.title}
                  className="w-full h-[360px] object-cover"
                />
              </div>
            )}

            <article className={`rounded-3xl p-6 md:p-8 border ${theme === 'dark' ? 'bg-dark-card border-gray-800 text-gray-200' : 'bg-white border-gray-200 text-gray-800'}`}>
              <div className="prose max-w-none prose-lg"
                style={{ color: theme === 'dark' ? '#e5e7eb' : '#1f2937' }}>
                <p className="whitespace-pre-line leading-relaxed">{blog.content}</p>
              </div>
            </article>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetailPage;

