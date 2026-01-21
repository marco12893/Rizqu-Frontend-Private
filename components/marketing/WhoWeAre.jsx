import FadeIn from 'components/atoms/fade-in';

export default function WhoWeAre() {
  return (
    <section className="bg-[#f5fff3] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2 className="text-center text-lg sm:text-xl font-semibold text-gray-900">Who We Are</h2>
          <p className="mt-4 sm:mt-6 text-center text-sm sm:text-base leading-7 sm:leading-8 text-gray-800 max-w-3xl mx-auto">
            Surya Grain Indonesia was established in 2009 in Sidoarjo, East Java, Indonesia, and we specialize in corn grits
            manufacturing. Our products are mainly used in the snack industry and the corn by-product waste is used in the
            animal feed industry.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
