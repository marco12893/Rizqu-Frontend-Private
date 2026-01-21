import FadeIn from 'components/atoms/fade-in';
import { Button } from '@/components/atoms/button';

export default function PartnerCTA() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <FadeIn>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">Partner with Surya Grain</h2>
          <p className="mt-3 text-gray-600">
            Ready to explore how our commitment to quality and sustainability can benefit your business? Reach out to us today.
          </p>
        </FadeIn>
        <FadeIn delay={120}>
          <div className="mt-6">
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
          </div>
        </FadeIn>
      </div>
    </section>  
  );
}
