import FadeIn from 'components/atoms/fade-in';

export default function ProductUseCase() {
  const images = [
    { 
      src: '/surya-grain.jpg/nabati.webp',
      alt: 'Nabati Wafer Product'
    },
    { 
      src: '/surya-grain.jpg/tango.webp',
      alt: 'Tango Wafer Product'
    }
  ];

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-10">
            Products Use Case
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {images.map((image, i) => (
              <div 
                key={i} 
                className="relative group overflow-hidden rounded-2xl shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="aspect-w-4 aspect-h-3 w-full overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-contain p-4 bg-white transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    style={{
                      maxHeight: '500px',
                      width: 'auto',
                      margin: '0 auto',
                      display: 'block',
                      transformOrigin: 'center',
                      willChange: 'transform'
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <span className="text-white font-medium text-lg">{image.alt}</span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
