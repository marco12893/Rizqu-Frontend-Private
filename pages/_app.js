import { Inter, Kadwa } from 'next/font/google';
import { DefaultSeo } from 'next-seo';
import Head from 'next/head';
import defaultSeo from 'configs/seo';
import SiteHeader from 'components/layout/SiteHeader';
import SiteFooter from 'components/layout/SiteFooter';
import WhatsAppButton from 'components/common/WhatsAppButton';
import { CategoryProvider } from 'contexts/CategoryContext';
import '/styles/globals.css';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const kadwa = Kadwa({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-kadwa',
});

// Prefer setting NEXT_PUBLIC_GA_ID in environment.
// Fallback to config value if needed.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || defaultSeo.googleAnalyticsId || '';
const ENABLED_GA = !!GA_ID && process.env.VERCEL_ENV === 'production';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    // console.log('GA ID:', GA_ID);
    // console.log('Enabled GA:', ENABLED_GA);
    // console.log('VERCEL_ENV:', process.env.VERCEL_ENV);

    if (!ENABLED_GA) return;
    const handleRouteChange = (url) => {
      // Ensure gtag is available
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', GA_ID, {
          page_path: url,
        });
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      {/* Favicons for light/dark mode */}
      <Head>
        {/* Early theme class to prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var root = document.documentElement;
                  var stored = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var initial = stored || (prefersDark ? 'dark' : 'light');
                  if (initial === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Dynamic favicon we control via JS (plus media-based fallbacks) */}
        <link id="dynamic-favicon" rel="icon" href="/favicon-light.svg" />
        {/* Light mode favicon */}
        <link rel="icon" href="/favicon-light.svg" media="(prefers-color-scheme: light)" />
        {/* Dark mode favicon */}
        <link rel="icon" href="/favicon-dark.svg" media="(prefers-color-scheme: dark)" />
        {/* Apple touch icon (use light by default; can duplicate for dark if desired) */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Safari pinned tab (optional if you provide a monochrome SVG) */}
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#16a34a" />
        {/* Theme colors for OS UI chrome */}
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0b3d2e" media="(prefers-color-scheme: dark)" />
      </Head>
      <DefaultSeo {...defaultSeo} />
      {ENABLED_GA ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      ) : null}
      <div className={`${inter.variable} ${kadwa.variable} min-h-screen flex flex-col`}>
        <SiteHeader />
        <main className="flex-1">
          <CategoryProvider>
            <Component {...pageProps} />
          </CategoryProvider>
        </main>
        <SiteFooter />
        <WhatsAppButton />
      </div>
    </>
  );
}
