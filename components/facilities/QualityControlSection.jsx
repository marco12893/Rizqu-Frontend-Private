import FadeIn from 'components/atoms/fade-in';
import { BeakerIcon, Cog6ToothIcon, ShieldCheckIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';

export default function QualityControlSection() {
  const qualityItems = [
    {
      icon: BeakerIcon,
      title: 'Lab Testing',
      description: 'Moisture, protein, and safety checks.'
    },
    {
      icon: Cog6ToothIcon,
      title: 'Process Control',
      description: 'Inline monitoring and calibration.'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Food Safety',
      description: 'HACCP-driven sanitation protocols.'
    },
    {
      icon: CheckBadgeIcon,
      title: 'Final Audit',
      description: 'Batch verification and traceability.'
    }
  ];

  return (
    <section id="quality-control" className="bg-white">
      <FadeIn className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-14">
        <h2 className="text-center text-lg sm:text-xl font-semibold text-gray-900">Rigorous Quality Control Process</h2>
        <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {qualityItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 text-center shadow-sm">
                <Icon className="mx-auto h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                <p className="mt-3 font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 text-sm text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
