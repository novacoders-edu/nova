import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://novacoders.in';

const SEO = ({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  titleIsComplete = false,
  structuredData,
  noindex = false,
}) => {
  const { pathname } = useLocation();

  const siteName    = 'Nova Coders';
  const defaultTitle = `${siteName} | MSME Registered Tech Community`;
  const defaultDescription =
    'Nova Coders is an MSME-registered tech community and service provider empowering developers through hackathons, workshops, and real-world projects in India.';
  const defaultImage = `${BASE_URL}/OG-image.jpeg`;

  const seoTitle       = title
    ? titleIsComplete
      ? title
      : `${title} | ${siteName}`
    : defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoImage       = ogImage ? `${BASE_URL}${ogImage}` : defaultImage;
  // Auto-generate canonical from current path if not explicitly provided
  const canonical      = canonicalUrl || `${BASE_URL}${pathname}`;
  const robots         = noindex
    ? 'noindex, nofollow, noarchive'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const breadcrumbLabels = {
    about: 'About',
    portfolio: 'Portfolio',
    services: 'Services',
    events: 'Events',
    contact: 'Contact',
    careers: 'Careers',
    demo: 'AI Automation Demo',
    'hackathon-highlights': 'Hackathon Highlights',
    'privacy-policy': 'Privacy Policy',
    terms: 'Terms of Service',
  };
  const pathSegments = pathname.split('/').filter(Boolean);
  const breadcrumbItems = pathSegments.map((segment, index) => {
    const url = `${BASE_URL}/${pathSegments.slice(0, index + 1).join('/')}`;
    return {
      '@type': 'ListItem',
      position: index + 2,
      name: breadcrumbLabels[segment] || segment,
      item: url,
    };
  });
  const breadcrumbData = pathSegments.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          ...breadcrumbItems,
        ],
      }
    : null;
  const jsonLd = [breadcrumbData, structuredData].filter(Boolean);

  return (
    <Helmet>
      {/* Core */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      {/* No meta keywords — Google ignores it; can hurt with Bing if stuffed */}
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <meta name="author" content="Nova Coders" />
      <meta http-equiv="content-language" content="en-IN" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type"         content={ogType} />
      <meta property="og:title"        content={seoTitle} />
      <meta property="og:description"  content={seoDescription} />
      <meta property="og:image"        content={seoImage} />
      <meta property="og:image:width"  content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url"          content={canonical} />
      <meta property="og:site_name"    content={siteName} />
      <meta property="og:locale"       content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image"       content={seoImage} />
      <meta name="twitter:site"        content="@nova_coders_007" />

      {/* Per-page structured data (JSON-LD) */}
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
