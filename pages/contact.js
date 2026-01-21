import { NextSeo } from 'next-seo';
import { getCanonicalUrl } from 'utils/seo';
import ContactSection from 'components/ContactSection';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      <NextSeo title="Contact" canonical={getCanonicalUrl('/contact')} />
      <ContactSection />
    </div>
  );
}
