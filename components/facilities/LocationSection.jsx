import FadeIn from 'components/atoms/fade-in';
import { Button } from '@/components/atoms/button';

export default function LocationSection() {
  return (
    <section className="bg-white px-2 sm:px-0">
      <FadeIn className="mx-auto max-w-6xl py-8 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
          {/* Map Container */}
          <div className="w-full">
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="relative pb-[75%] sm:pb-[56.25%] h-0">
                <iframe
                  title="CV Surya Grain Indonesia - Map"
                  className="absolute top-0 left-0 w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allow="geolocation 'none'"
                  src={
                    'https://www.google.com/maps?q=' +
                    encodeURIComponent('CV Surya Grain Indonesia, Jl. Industri KM.24 No.22, Trosobo, Taman, Sidoarjo, Jawa Timur 61257') +
                    '&hl=id&z=16&output=embed'
                  }
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="px-2 sm:px-4">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-primary">Facilities</p>
            <h2 className="mt-1 text-xl sm:text-2xl font-semibold text-gray-900">CV SURYA GRAIN INDONESIA</h2>
            <p className="mt-2 text-sm text-gray-700 leading-relaxed">
              We manufacture high-quality grain-based ingredients and confectionery inputs with
              strict quality control and timely delivery.
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-gray-800 list-disc list-inside">
              <li>Close to major logistics routes in Sidoarjo</li>
              <li>On-site quality lab and controlled storage</li>
              <li>Experienced team and scalable capacity</li>
            </ul>
            <div className="mt-4 sm:mt-6">
              <Button
                href={
                  'https://www.google.com/maps/search/?api=1&query=' +
                  encodeURIComponent('CV Surya Grain Indonesia, Sidoarjo, Jawa Timur, Indonesia')
                }
                target="_blank"
                rel="noopener noreferrer"
                color="primary"
                className="w-full sm:w-auto justify-center px-6 py-2.5 text-sm sm:text-base"
              >
                <span className="flex items-center justify-center">
                  <svg 
                    className="w-4 h-4 mr-2 flex-shrink-0" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Find our location
                </span>
              </Button>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
