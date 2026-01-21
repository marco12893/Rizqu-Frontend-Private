import { NextSeo } from 'next-seo';
import { useRouter } from 'next/router';
import { getCanonicalUrl } from 'utils/seo';
import FadeIn from 'components/atoms/fade-in';
import useTranslation from 'hooks/useTranslation';
import CareersHero from 'components/careers/CareersHero';
import CareersIntroNote from 'components/careers/CareersIntroNote';
import CareersTimeline from 'components/careers/CareersTimeline';
import CareersOpenings from 'components/careers/CareersOpenings';
import CareersCTA from 'components/careers/CareersCTA';

const jobOpenings = [
  {
    id: 1,
    title: 'Supply Chain Manager',
    type: 'Full-time',
    location: 'Jakarta, Indonesia',
    description: 'We are looking for an experienced Supply Chain Manager to oversee and manage our company’s supply chain and logistics strategy and operations in order to maximize the process efficiency and productivity.'
  },
  {
    id: 2,
    title: 'Quality Control Specialist',
    type: 'Full-time',
    location: 'Surabaya, Indonesia',
    description: 'We are seeking a detail-oriented Quality Control Specialist to ensure our products meet all necessary requirements before they reach our customers.'
  },
  {
    id: 3,
    title: 'Agricultural Field Officer',
    type: 'Contract',
    location: 'East Java, Indonesia',
    description: 'Join our team as an Agricultural Field Officer to work directly with our farming partners, ensuring sustainable and high-quality agricultural practices.'
  },
];

const companyTimeline = [
  {
    year: 2009,
    title: 'Company Founded',
    description:
      'Surya Grain Indonesia was founded to deliver a consistent, high‑quality food supply. We began with a network of local growers and a commitment to integrity, transparency, and sustainability.',
    highlights: ['Early partnerships with local farmers', 'Baseline quality standards for raw material selection'],
    img: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=60',
    alt: 'Founding year'
  },
  {
    year: 2012,
    title: 'Regional Expansion',
    description:
      'We expanded our supply network across Java and strengthened logistics operations. Greater scale enabled more stable inventory and more predictable delivery times.',
    highlights: ['Added regional distribution hubs', 'Optimized routes and delivery lead times'],
    img: 'https://images.unsplash.com/photo-1542834369-f10ebf06d3cb?auto=format&fit=crop&w=1200&q=60',
    alt: 'Regional logistics expansion'
  },
  {
    year: 2016,
    title: 'Quality Certification',
    description:
      'We achieved key quality and food‑safety certifications to elevate product standards. QA/QC systems were implemented end‑to‑end across the value chain.',
    highlights: ['HACCP/ISO 22000 implementation', 'Routine audits and training for the quality team'],
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=60',
    alt: 'Quality certification'
  },
  {
    year: 2019,
    title: 'New Processing Facility',
    description:
      'A modern processing facility came online to increase capacity and efficiency. Automation helped maintain consistent quality while reducing waste.',
    highlights: ['Automated sorting and packaging', 'Higher capacity and strengthened food safety'],
    img: 'https://images.unsplash.com/photo-1581094794329-c8112b5f7e09?auto=format&fit=crop&w=1200&q=60',
    alt: 'Processing facility'
  },
  {
    year: 2022,
    title: 'Export Readiness',
    description:
      'We prepared export channels and collaborations with international partners. Compliance and quality standards were reinforced for global markets.',
    highlights: ['Standardized export documentation', 'Cross‑border supply chain partnerships'],
    img: 'https://images.unsplash.com/photo-1517959105821-eaf2591984dd?auto=format&fit=crop&w=1200&q=60',
    alt: 'Export logistics'
  },
  {
    year: 2024,
    title: 'Digital Transformation',
    description:
      'Digital transformation strengthened supply chain visibility, data‑driven quality monitoring, and faster decision‑making.',
    highlights: ['End‑to‑end traceability dashboards', 'Real‑time quality analytics and forecasting'],
    img: 'https://images.unsplash.com/photo-1556125574-d7f27ec36a06?auto=format&fit=crop&w=1200&q=60',
    alt: 'Digital systems'
  }
];

export default function Careers() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <NextSeo
        title={`Careers - Surya Grain Indonesia`}
        description="Join our team at Surya Grain Indonesia. Explore career opportunities in agriculture, supply chain, and quality control."
        canonical={getCanonicalUrl('/careers')}
      />

      <CareersHero />
      <CareersIntroNote />
      {/* Temporarily hidden as per request
      <CareersTimeline companyTimeline={companyTimeline} />
      */}
      <CareersOpenings jobOpenings={jobOpenings} />
      <CareersCTA />
    </div>
  );
}
