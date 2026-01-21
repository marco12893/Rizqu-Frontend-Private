import { useRouter } from 'next/router';
import { GlobeAltIcon } from '@heroicons/react/24/outline';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { locales, locale: currentLocale, asPath } = router;

  const changeLanguage = (e) => {
    const locale = e.target.value;
    router.push(asPath, asPath, { locale });
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <GlobeAltIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
      </div>
      <select
        onChange={changeLanguage}
        value={currentLocale}
        className="block w-full appearance-none rounded-md border border-gray-300 bg-white py-2 pl-10 pr-8 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-blue-500 sm:text-sm"
      >
        {locales.map((locale) => (
          <option key={locale} value={locale} className="dark:bg-gray-800">
            {locale === 'en' ? 'English' : locale === 'id' ? 'Bahasa Indonesia' : locale}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
        <svg
          className="h-4 w-4 text-gray-400"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );
}
