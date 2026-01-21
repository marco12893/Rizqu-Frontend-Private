import FadeIn from 'components/atoms/fade-in';

export default function CareersHero() {
  return (
    <section className="bg-primary-light">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 text-center">
        <FadeIn>
          <h1 className="text-2xl sm:text-4xl font-semibold text-gray-900">Join Our Team</h1>
          <p className="mt-3 sm:mt-4 max-w-3xl mx-auto text-gray-700 text-sm sm:text-base leading-7 sm:leading-8">
            Build your career in a company that advances sustainable agriculture and quality food supply.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
