import FadeIn from 'components/atoms/fade-in';

export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center text-center bg-primary-light">
      <FadeIn className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-gray-900">Our World-Class Facilities</h1>
        <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-gray-600">
          Designed for efficiency, quality, and scale — from automated sorting to rigorous quality control.
        </p>
      </FadeIn>
    </section>
  );
}
