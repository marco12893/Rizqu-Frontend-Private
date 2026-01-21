# Next.js Modern Template

A clean, modern, and flexible Next.js template for building fast and SEO-friendly websites.

## Features

- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS 4.0 with JIT compiler
- 🌓 Built-in dark mode support
- 📱 Fully responsive design
- 🔍 SEO optimized with next-seo
- 🚀 Optimized for performance
- 🛠 Developer experience focused

## Getting Started

1. **Clone the repository**
   ```bash
   git clone [your-repo-url] my-project
   cd my-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser to see the result.

## Project Structure

```
/
├── public/            # Static files
├── src/
│   ├── components/    # Reusable components
│   ├── configs/       # Configuration files
│   ├── pages/         # Page components
│   ├── styles/        # Global styles
│   └── utils/         # Utility functions
├── .env.local         # Environment variables
├── next.config.js     # Next.js configuration
└── tailwind.config.js # Tailwind CSS configuration
```

## Available Scripts

- `dev` - Start development server
- `build` - Build for production
- `start` - Start production server
- `lint` - Run ESLint
- `format` - Format code with Prettier

## Environment Variables

Create a `.env.local` file and add:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Fast-start: New Client Setup

This template includes a centralized site configuration, global layout, and ready-to-use pages/components so you can launch new sites quickly.

### Edit once, update everywhere

- Branding and content: `template/configs/site.js`
  - name, tagline, description
  - logo file and size (`public/logo.svg` by default)
  - navigation (`site.nav`) and footer links/socials
  - WhatsApp phone and default message (`site.whatsapp`)
- Default SEO: `template/configs/seo.js`
  - Uses `NEXT_PUBLIC_SITE_URL` and `site.ogImage` (default `public/og-image.svg`)

### Global layout and components

- Header: `template/components/layout/SiteHeader.jsx`
- Footer: `template/components/layout/SiteFooter.jsx`
- Floating WhatsApp button: `template/components/common/WhatsAppButton.jsx`
- Contact form: `template/components/forms/ContactForm.jsx`

These are wired globally in `template/pages/_app.js` via `DefaultSeo`, `SiteHeader`, `SiteFooter`, and `WhatsAppButton`.

### Pre-built pages

- Home: `template/pages/index.js`
- About: `template/pages/about.js`
- Services: `template/pages/services.js`
- Contact: `template/pages/contact.js`
- Blog index: `template/pages/blog/index.js`

Each page uses Next SEO with a proper canonical URL via `getCanonicalUrl()` from `template/utils/seo.js`.

### Contact API

- Simple handler: `template/pages/api/contact.js`
  - Logs submissions server-side; replace with your email/CRM provider.

### Quick steps per new project

1) Update `.env.local` with your site URL.
2) Edit `configs/site.js` (brand name, tagline, description, nav, socials, WhatsApp phone, contact info).
3) Replace `public/logo.svg` and `public/og-image.svg` with your client’s assets (keep filenames or update `site.logo.src`/`site.ogImage`).
4) Adjust copy on the pre-built pages as needed.
5) Optional blog: enable Prisma (see section below) and wire your blog to `/api/examples/prisma/posts` or directly to Prisma/CMS.

## Deployment

### Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPO_URL)

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=YOUR_REPO_URL)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## Optional: Prisma (Blog-ready)

This template includes an optional Prisma setup so you can quickly add a blog (Posts, Categories, Users) when needed. It is fully opt‑in and will not affect projects that don't use a database.

### What's included

- `prisma/schema.prisma` with `Post`, `Category`, `User` models
- `utils/prisma.js` lazy, env-guarded Prisma client (safe when no DATABASE_URL)
- Example API routes under `pages/api/examples/prisma/`:
  - `/api/examples/prisma/health` – status endpoint
  - `/api/examples/prisma/posts` – list/create posts

### Quick start

1) Create `.env.local`

```
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
# Optional: set provider in schema (defaults to postgresql)
# PRISMA_DB_PROVIDER=postgresql
```

2) Generate client and create tables

```
npm run prisma:generate
npm run db:push
```

3) Seed sample data (optional)

```
npm run prisma:seed
```

4) Test endpoints

- GET `http://localhost:3000/api/examples/prisma/health`
- GET `http://localhost:3000/api/examples/prisma/posts`

### Use in your code

```js
// Example usage
import prisma from 'utils/prisma';

export async function getPublishedPosts() {
  if (!prisma) return [];// Prisma disabled (no DATABASE_URL)
  return prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });
}
```

Notes:

- Provider defaults to `postgresql` in `prisma/schema.prisma`. Change it if you use MySQL/SQLite.
- In serverless environments, avoid long-lived connections. The example API routes connect per request and disconnect in `finally`.
- For production workflows prefer `prisma migrate` over `db push`.
