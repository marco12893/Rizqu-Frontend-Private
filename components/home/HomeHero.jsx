import { useState } from 'react';
import FadeIn from 'components/atoms/fade-in';
import { Button } from 'components/atoms/button';

export default function HomeHero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className="relative flex items-center justify-center text-center overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        minHeight: '60vh',
      }}
    >
      {/* Background Image with Hover Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-in-out"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=60')",
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 transition-opacity duration-500 group-hover:opacity-80" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16 transform transition-all duration-500 group-hover:scale-[1.01]">
        <FadeIn>
          <h1 className="font-sans text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-white drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300">
            Surya Grain, Sustaining Futures
          </h1>
          <p className="mx-auto mt-4 sm:mt-5 max-w-3xl text-sm sm:text-base md:text-lg leading-6 sm:leading-7 md:leading-8 text-gray-200 group-hover:text-white transition-colors duration-300">
            Surya Wheat is your trusted partner for premium quality grains, meticulously sourced and processed to perfection. Experience the difference in every harvest.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-1">
            <Button 
              href="/contact"
              color="primary"
              variant="solid"
              className="group/btn w-full sm:w-auto transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <span className="flex items-center gap-2">
                Contact Us
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Button>

            <Button 
              href="/products" 
              color="white"
              outline
             className="group/btn w-full sm:w-auto transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
            <span className="flex items-center gap-2">
                View Products
                <svg 
                  className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </span>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
