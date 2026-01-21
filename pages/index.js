import { NextSeo } from 'next-seo';
import { useRouter } from 'next/router';
import { getCanonicalUrl } from 'utils/seo';
import useTranslation from '../hooks/useTranslation';
import CoreAdvantages from 'components/marketing/CoreAdvantages';
import TrustedBy from 'components/marketing/TrustedBy';
import WhoWeAre from 'components/marketing/WhoWeAre';
import HomeHero from 'components/home/HomeHero';
import ProductUseCase from 'components/marketing/ProductUseCase';

export default function Home() {
  const router = useRouter();
  const { t } = useTranslation();


  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <NextSeo
        title={t('title')}
        description={t('description')}
        canonical={getCanonicalUrl('/')}
        openGraph={{
          title: t('title'),
          description: t('description'),
          site_name: t('title'),
        }}
        additionalLinkTags={[
          {
            rel: 'icon',
            href: '/favicon.ico',
          },
        ]}
      />
      <main>
        <HomeHero />
        <WhoWeAre />
        <CoreAdvantages />
        <ProductUseCase />
        <TrustedBy />

        {/* Removed features and CTA sections as requested */}
      </main>

      {/* Footer is rendered globally in _app.js */}
    </div>
  );
}
