import { Helmet } from 'react-helmet-async';

type KeywordInput = string | string[] | undefined;

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: KeywordInput;
  canonical?: string;
  image?: string;
  noIndex?: boolean;
  structuredData?: Record<string, any>;
}

// Type assertion to handle React 19 compatibility
const HelmetComponent = Helmet as any;

const SITE_NAME = 'NanoFlows';
const DEFAULT_DESCRIPTION =
  'NanoFlows builds AI-native products, automation, and learning experiences.';
const DEFAULT_IMAGE = '/Nano-flows-icon.png';
const BASE_URL = import.meta.env.VITE_SITE_URL || 'https://nanoflows.ai';

const toKeywordString = (keywords?: KeywordInput) => {
  if (!keywords) return '';
  return Array.isArray(keywords) ? keywords.filter(Boolean).join(', ') : keywords;
};

const resolveCanonical = (canonical?: string) => {
  if (!canonical) return '';
  if (canonical.startsWith('http')) return canonical;
  const path = canonical.startsWith('/') ? canonical : `/${canonical}`;
  return `${BASE_URL}${path}`;
};

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords,
  canonical,
  image = DEFAULT_IMAGE,
  noIndex = false,
  structuredData,
}: SEOProps) {
  const keywordContent = toKeywordString(keywords);
  const canonicalUrl = resolveCanonical(canonical);
  const pageTitle = title || SITE_NAME;

  return (
    <HelmetComponent>
      <title>{pageTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywordContent && <meta name="keywords" content={keywordContent} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      <meta property="og:title" content={pageTitle} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {image && <meta name="twitter:image" content={image} />}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </HelmetComponent>
  );
}

