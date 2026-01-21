/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'], // Add your image domains here
  },
  // Remove i18n since you don't need multi-language
  env: {
    SITE_URL: process.env.SITE_URL || 'http://localhost:3000',
    // Override DATABASE_URL to use working credentials
    DATABASE_URL: process.env.DATABASE_URL,
  },
  async rewrites() {
    return [
      // Serve the existing products page at /products
      { source: '/products', destination: '/products/products' },
      // Temporarily serve facilities content from existing page path
      { source: '/facilities', destination: '/fasilities' },
    ];
  },
  async redirects() {
    return [
      {
        source: '/fasilities',
        destination: '/facilities',
        permanent: true,
      },
    ];
  },
  // Webpack configuration
  webpack: (config, { isServer }) => {
    // Add custom webpack configuration here
    return config;
  },
  // i18n configuration (uncomment if needed)
  // i18n: {
  //   locales: ['en', 'es'],
  //   defaultLocale: 'en',
  // },
};

module.exports = nextConfig;
