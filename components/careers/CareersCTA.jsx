import FadeIn from 'components/atoms/fade-in';
import { Button } from '@/components/atoms/button';

export default function CareersCTA() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to grow with us?</h2>
          <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Join our team and be part of Indonesia's agricultural future
          </p>
          <Button
            href="/contact"
            color="primary"
            variant="solid"
            className="group/btn w-full sm:w-auto transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span className="flex items-center">
              Contact Us
              <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
