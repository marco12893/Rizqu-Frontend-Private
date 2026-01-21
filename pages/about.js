import { NextSeo } from 'next-seo';
import { getCanonicalUrl } from 'utils/seo';
import AboutOverview from 'components/about/AboutOverview';

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <NextSeo title="About" canonical={getCanonicalUrl('/about')} />
      <AboutOverview />
    </div>
  );
}
