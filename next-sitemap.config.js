/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com', // Your website URL
  generateRobotsTxt: true, // Generate robots.txt
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/', // Allow all pages by default
        // disallow: ['/admin', '/api'], // Disallow admin and API routes
      },
    ],
  },
  exclude: ['/server-sitemap.xml', '/admin/*', '/api/*'], // Exclude admin and API routes
  generateIndexSitemap: true, // Generate index sitemap for large sites
  outDir: 'public', // Output directory for sitemap files
  // Additional options for dynamic routes
  // Example:
  // routes: async () => {
  //   // Generate dynamic routes here if needed
  //   return [
  //     { loc: '/dynamic-page', lastmod: new Date().toISOString() },
  //   ]
  // },
}
