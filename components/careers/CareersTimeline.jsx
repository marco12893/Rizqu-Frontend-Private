import FadeIn from 'components/atoms/fade-in';

export default function CareersTimeline({ companyTimeline }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">From our beginning in 2009, we continue to grow with a focus on quality, reliability, and sustainability.</p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Central timeline line */}
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] bg-gray-200" aria-hidden="true" />

            <ul className="space-y-10 sm:space-y-12">
              {companyTimeline.map((step, idx) => {
                const isLeft = idx % 2 === 0; // even -> left, odd -> right
                const Content = (
                  <div className={`group ${isLeft ? 'sm:pr-6' : 'sm:pl-6'}`}>
                    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className={`flex items-start gap-4 ${isLeft ? '' : ''}`}>
                        <div className="shrink-0">
                          <img
                            src={step.img}
                            alt={step.alt || step.title}
                            loading="lazy"
                            className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-md shadow-sm group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className={`flex items-center gap-3 ${isLeft ? '' : ''}`}>
                            <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">{step.year}</span>
                            <span className="hidden sm:inline-block h-2 w-2 rounded-full bg-green-600" aria-hidden />
                          </div>
                          <h3 className="mt-1 text-base sm:text-lg font-semibold text-gray-900">{step.title}</h3>
                          <p className="mt-2 text-sm text-gray-600 leading-6">{step.description}</p>
                          {step.highlights && step.highlights.length > 0 && (
                            <ul className="mt-2 list-disc pl-5 text-sm text-gray-600 space-y-1">
                              {step.highlights.map((h, i) => (
                                <li key={i}>{h}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <FadeIn key={step.year} as="li" delay={idx * 100} className="relative">
                    {/* Dot on the center line */}
                    <span
                      className="absolute left-1/2 -translate-x-1/2 mt-2 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-green-600 ring-4 ring-white shadow"
                      aria-hidden
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-stretch">
                      {isLeft ? (
                        <>
                          {Content}
                          <div aria-hidden className="hidden sm:block" />
                        </>
                      ) : (
                        <>
                          <div aria-hidden className="hidden sm:block" />
                          {Content}
                        </>
                      )}
                    </div>
                  </FadeIn>
                );
              })}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
