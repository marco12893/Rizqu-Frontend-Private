import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import site from 'configs/site';
import { Button } from '@/components/atoms/button';
import Image from 'next/image';

export default function SiteHeader() {
  const router = useRouter();
  const isActive = (href) => {
    if (href === '/') return router.asPath === '/';
    return router.asPath === href || router.asPath.startsWith(href + '/');
  };
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('system');

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = stored || (prefersDark ? 'dark' : 'light');
    setTheme(initial);
    if (initial === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    // Set favicon and theme-color to match initial theme
    const fav = document.getElementById('dynamic-favicon');
    if (fav) fav.setAttribute('href', initial === 'dark' ? '/favicon-dark.svg' : '/favicon-light.svg');
    const themeMeta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (themeMeta) themeMeta.setAttribute('content', initial === 'dark' ? '#0b3d2e' : '#ffffff');
  }, []);

  const toggleTheme = () => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    if (next === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    // Update dynamic favicon
    const fav = document.getElementById('dynamic-favicon');
    if (fav) fav.setAttribute('href', next === 'dark' ? '/favicon-dark.svg' : '/favicon-light.svg');
    // Update theme-color (fallback meta without media)
    let themeMeta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!themeMeta) {
      themeMeta = document.createElement('meta');
      themeMeta.setAttribute('name', 'theme-color');
      document.head.appendChild(themeMeta);
    }
    themeMeta.setAttribute('content', next === 'dark' ? '#0b3d2e' : '#ffffff');
  };

  return (
    <header className="bg-primary-dark text-white sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Image src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} className="h-14 w-10 object-cover" />
              {site.logo.showText && (
                <span className="text-sm font-semibold text-white dark:text-white uppercase">{site.name}</span>
              )}
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-block text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-[#6AA84F] after:transition-transform after:duration-500 ${
                  isActive(item.href) ? 'text-white dark:text-white after:scale-x-100' : 'text-white dark:text-gray-300 after:scale-x-0 hover:text-white dark:hover:text-white hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button 
              color="primary" 
              href="/contact"
              variant="solid"
              className="group/btn transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Contact
            </Button>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:text-white dark:text-gray-300 dark:hover:text-white"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="space-y-1 px-4 py-4">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative block rounded-md px-2 py-2 text-sm transition-colors ${
                  isActive(item.href) ? 'text-white dark:text-white' : 'text-gray-700 hover:text-white dark:text-gray-200 dark:hover:text-white'
                }`}
              >
                <span className={`relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:bg-primary after:transition-transform after:duration-500 ${
                  isActive(item.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
            <div className="pt-2">
              <Button
                color="primary"
                href="/contact"
                variant="solid"
                className="group/btn w-full justify-center transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
