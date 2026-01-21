import { NextSeo } from 'next-seo';
import { getCanonicalUrl } from 'utils/seo';
import HeroSection from 'components/facilities/HeroSection';
import LocationSection from 'components/facilities/LocationSection';
import ProductionStatsSection from 'components/facilities/ProductionStatsSection';
import TechnologySection from 'components/facilities/TechnologySection';
import QualityControlSection from 'components/facilities/QualityControlSection';
import StandardsSection from 'components/facilities/StandardsSection';
import PartnerCTA from 'components/marketing/PartnerCTA';

export default function Facilities() {
  return (
    <div className="min-h-screen bg-white dark:bg-white dark:text-gray-900">
      <NextSeo title="Facilities" canonical={getCanonicalUrl('/facilities')} />
      
      <HeroSection />
      <LocationSection />
      <ProductionStatsSection />
      <TechnologySection />
      <QualityControlSection />
      <StandardsSection />
      <PartnerCTA />
    </div>
  );
}
