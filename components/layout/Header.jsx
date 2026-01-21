import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import site from 'configs/site';

export default function Header() {
  const router = useRouter();
  const isActive = (href) => {
    if (href === '/') return router.asPath === '/';
    return router.asPath === href || router.asPath.startsWith(href + '/');
  };
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1">
              <img src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} className="h-8 w-8" />
              {site.logo.showText && (
                <span className="text-base font-semibold tracking-tight text-gray-900 dark:text-white">{site.name}</span>
              )}
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-block text-sm transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-[#6AA84F] after:transition-transform after:duration-300 ${
                  isActive(item.href) ? 'text-gray-900 dark:text-white after:scale-x-100' : 'text-gray-600 dark:text-gray-300 after:scale-x-0 hover:text-gray-900 dark:hover:text-white hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact" className="inline-flex items-center rounded-md bg-[#6AA84F] px-3 py-2 text-sm font-medium text-white hover:bg-[#5e9747] focus:outline-none focus:ring-2 focus:ring-[#6AA84F] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5">
              Contact
            </Link>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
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
                className={`block rounded-md px-2 py-2 text-sm transition-colors duration-200 ${
                  isActive(item.href) ? 'text-gray-900 dark:text-white' : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <span className={`relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:bg-[#6AA84F] after:transition-transform after:duration-300 ${
                  isActive(item.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-md bg-[#6AA84F] px-3 py-2 text-sm font-medium text-white hover:bg-[#5e9747] focus:outline-none focus:ring-2 focus:ring-[#6AA84F] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
