import FadeIn from 'components/atoms/fade-in';
import { BuildingOffice2Icon, CubeTransparentIcon, ScaleIcon } from '@heroicons/react/24/outline';

export default function ProductionStatsSection() {
  return (
    <section id="production-scale" className="bg-white">
      <FadeIn className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16">
        <h2 className="text-center text-lg sm:text-xl font-semibold text-gray-900">Impressive Production Scale</h2>
        <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 text-center shadow-sm">
            <BuildingOffice2Icon className="mx-auto h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <p className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-gray-900">500,000 MT</p>
            <p className="text-sm text-gray-600">Annual Storage Capacity</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 text-center shadow-sm">
            <CubeTransparentIcon className="mx-auto h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <p className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-gray-900">200,000 MT</p>
            <p className="text-sm text-gray-600">Processing Capacity</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 text-center shadow-sm">
            <ScaleIcon className="mx-auto h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <p className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-gray-900">1,500 MT</p>
            <p className="text-sm text-gray-600">Daily Throughput</p>
          </div>
        </div>
      </FadeIn>
    </section> 
  );
}
