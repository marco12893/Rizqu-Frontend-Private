import Hero from './Hero';
import GuidingPrinciples from './GuidingPrinciples';
import ValuesGrid from './ValuesGrid';
import CompanyProfile from './CompanyProfile';
import FadeIn from 'components/atoms/fade-in';

export default function AboutOverview() {
  return (
    <div className="relative bg-white dark:bg-gray-900 overflow-hidden">
      {/* Top soft gradient */}
      <div className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-56 bg-gradient-to-b from-green-100/70 to-transparent dark:from-green-900/30 blur-2xl" />

      {/* Subtle dots pattern layer */}
      <div
        className="pointer-events-none absolute -z-10 inset-0 opacity-[0.25] dark:opacity-[0.15]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Bottom soft gradient */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-28 -z-10 h-64 bg-gradient-to-t from-green-100/70 to-transparent dark:from-green-900/30 blur-2xl" />

      {/* Content sections (unchanged) */}
      <Hero />
      <CompanyProfile />
      <GuidingPrinciples />
      <ValuesGrid />
    </div>
  );
}
