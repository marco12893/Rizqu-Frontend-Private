import React from 'react';
import FadeIn from '../atoms/FadeIn';

const Sustainability = () => {
  const sustainabilityFeatures = [
    {
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Energy Efficiency",
      description: "Reduced carbon footprint by 25% through solar panels and efficient systems."
    },
    {
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      title: "Waste Reduction",
      description: "98% of byproducts recycled or repurposed through our zero-waste initiative."
    },
    {
      icon: (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Water Stewardship",
      description: "40% reduction in water usage with advanced recycling systems."
    }
  ];

  const certifications = ['ISO 14001', 'RSPO', 'ISCC', 'LEED'];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Sustainable <span className="text-green-600">Practices</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Committed to environmental stewardship and sustainable grain processing.
            </p>
          </div>
        </FadeIn>

        {/* Sustainability Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sustainabilityFeatures.map((feature, idx) => (
            <FadeIn key={feature.title} delay={idx * 50}>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full hover:shadow-md transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-green-50 text-green-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications */}
        <FadeIn delay={150}>
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Our Certifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
              {certifications.map((cert, idx) => (
                <div key={idx} className="text-center p-4">
                  <div className="flex items-center justify-center h-16 w-16 mx-auto mb-3 rounded-full bg-gray-50">
                    <span className="text-green-600 font-bold">{cert}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Sustainability;
