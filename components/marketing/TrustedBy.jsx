import FadeIn from 'components/atoms/fade-in';

export default function TrustedBy() {
  const baseBrands = [
    { name: 'Garudafood', src: '/surya-grain.jpg/Garuda-Food-Cropped.png' },
    { name: 'Nabati', src: '/surya-grain.jpg/Nabati_brand_logo.svg.png' },
    { name: 'Tango', src: '/surya-grain.jpg/Tango_2017.webp' },
  ];

  // Generate 20 placeholder logos
  const extraBrands = Array.from({ length: 20 }, (_, i) => ({
    name: `Brand ${i + 1}`,
    src: `https://placehold.co/160x48?text=B${i + 1}`,
  }));

  const brands = [...baseBrands, ...extraBrands];

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <h3 className="text-center text-xl sm:text-2xl font-semibold tracking-wide text-gray-800">
            Trusted by Industry Leaders
          </h3>
        </FadeIn>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-6 sm:gap-x-8 sm:gap-y-6 lg:gap-x-8 xl:gap-x-10">
          {brands.map((b, idx) => (
            <FadeIn
              key={`${b.name}-${idx}`}
              className="group relative flex items-center cursor-pointer focus-within:ring-2 focus-within:ring-gray-400-500 rounded"
              delay={idx * 60}
            >
              <span className="sr-only">{b.name}</span>
              {b.src ? (
                <img
                  src={b.src}
                  alt={b.name}
                  className={`${(b.name?.startsWith('Garudafood') || b.src?.includes('Garuda-Food-Cropped')) ? 'h-16 sm:h-24' : 'h-10 sm:h-12'} w-auto object-contain transition-transform duration-200 ease-out opacity-90 group-hover:opacity-100 group-hover:scale-105`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-10 w-28 sm:h-12 sm:w-32 text-gray-300">
                  <svg viewBox="0 0 160 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                    <rect x="1.5" y="1.5" width="157" height="45" rx="8" stroke="currentColor" strokeWidth="3" />
                    <path d="M40 32l10-16 16 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
