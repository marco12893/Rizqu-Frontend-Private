import FadeIn from 'components/atoms/fade-in';

export default function ProductsHero() {
  return (
    <section className="bg-white">
      <div className="px-0 py-0">
        <div className="relative overflow-hidden">
          <img
            src="/surya-grain.jpg/tyler-casey-CkZF0-etxU8-unsplash.webp"
            alt="Products hero"
            loading="lazy"
            className="block w-full h-[50vh] sm:h-[45vh] lg:h-[60vh] object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center text-center px-6">
            <FadeIn>
              <h1 className="text-2xl sm:text-3xl font-semibold text-white">Our Premium Grains</h1>
              <p className="mt-3 max-w-3xl mx-auto text-white/90 text-sm sm:text-base">
                Discover Surya Grain's extensive selection of high-quality grains, meticulously sourced and processed to
                meet global standards for various industrial and culinary applications.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
