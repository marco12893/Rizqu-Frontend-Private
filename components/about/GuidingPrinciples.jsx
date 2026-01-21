import { HandThumbUpIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Card from './Card';
import FadeIn from 'components/atoms/fade-in';

export default function GuidingPrinciples() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center px-2 sm:px-0">
          <FadeIn>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:mt-4 sm:text-3xl lg:text-4xl">
              Guiding Principles
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-base text-gray-600 sm:mt-3 sm:text-lg">
              The pillars that define our commitment to excellence and sustainable growth in the agricultural sector
            </p>
          </FadeIn>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2 lg:gap-10">
          <FadeIn>
            <Card 
              icon={<HandThumbUpIcon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />} 
              title="Our Mission" 
              text={
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-base font-medium text-gray-700 sm:text-lg">To be the leading provider of high-quality agricultural products by:</p>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {[
                      "Delivering premium quality grains that meet international standards",
                      "Implementing sustainable and environmentally friendly farming practices",
                      "Building strong, long-term relationships with farmers and partners",
                      "Ensuring food security through responsible agricultural development",
                      "Empowering local communities through fair trade and ethical business practices"
                    ].map((item, index) => (
                      <li key={index} className="relative pl-5 text-sm text-gray-600 sm:pl-6 sm:text-base">
                        <span className="absolute left-0 top-2.5 h-1.5 w-1.5 rounded-full bg-primary sm:top-3"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              } 
              className="h-full p-5 sm:p-6 lg:p-7"
            />
          </FadeIn>
          
          <FadeIn delay={100}>
            <Card 
              icon={<SparklesIcon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" />} 
              title="Our Vision" 
              text={
                <div className="space-y-3 sm:space-y-4">
                  <p className="text-base font-medium text-gray-700 sm:text-lg">To revolutionize the agricultural industry by 2030 through:</p>
                  <ul className="space-y-2.5 sm:space-y-3">
                    {[
                      "Becoming a global leader in sustainable grain production and distribution",
                      "Pioneering innovative farming technologies and practices",
                      "Reducing environmental impact while maximizing yield and quality",
                      "Creating a positive social impact in the communities we serve",
                      "Setting new benchmarks for quality, reliability, and sustainability in agribusiness"
                    ].map((item, index) => (
                      <li key={index} className="relative pl-5 text-sm text-gray-600 sm:pl-6 sm:text-base">
                        <span className="absolute left-0 top-2.5 h-1.5 w-1.5 rounded-full bg-primary-light sm:top-3"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              }
              className="h-full bg-gradient-to-br from-white to-primary-50 p-5 sm:p-6 lg:p-7"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
