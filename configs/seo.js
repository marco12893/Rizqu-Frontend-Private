import site from './site';

const defaultSeo = {
  titleTemplate: `%s | ${site.name}`,
  defaultTitle: site.name,
  description: site.description,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    site_name: site.name,
    images: [
      {
        url: `${site.url}${site.ogImage}`,
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    handle: '@',
    site: '@',
    cardType: 'summary_large_image',
  },
  // Optional: Configure GA via config (fallback if env is not set)
  // Prefer setting NEXT_PUBLIC_GA_ID in your environment for production.
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || 'ERISTA_23',
};

export default defaultSeo;
