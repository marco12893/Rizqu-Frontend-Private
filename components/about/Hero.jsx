import FadeIn from 'components/atoms/fade-in';

export default function Hero() {
  return (
    <>
      <section className="bg-primary-light">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 sm:py-16 text-center">
          <FadeIn>
            <h1 className="text-2xl sm:text-4xl font-semibold text-gray-900">Our Story: Cultivating
              <br className="hidden sm:block" /> Trust and Quality</h1>
            <p className="mt-3 sm:mt-4 max-w-3xl mx-auto text-gray-700 text-sm sm:text-base leading-7 sm:leading-8">
              At Surya Grain, we have forged strong partnerships throughout the supply chain to
              consistently deliver premium grains to our customers. Our commitment to integrity,
              sustainability, and continuous improvement drives the highest quality standards in
              everything we do.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Factory image placed OUTSIDE the green box */}
      <section className="bg-white">
        <FadeIn className="px-0 -mt-2">
          <img
            src="/surya-grain.jpg/factory-sgi.webp"
            alt="Factory facilities"
            loading="lazy"
            className="block w-full object-cover"
          />
        </FadeIn>
      </section>
    </>
  );
}
