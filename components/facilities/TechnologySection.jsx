import FadeIn from 'components/atoms/fade-in';

export default function TechnologySection() {
  const technologies = [
    {
      title: 'Automated Sorting Systems',
      desc: "Our facilities utilize state-of-the-art automated sorting systems equipped with precision sensors and optics to identify and remove impurities, ensuring only the highest quality grains proceed to the next stage.",
      img: '/surya-grain.jpg/sortingsistem.webp',
    },
    {
      title: 'Precision Milling Machines',
      desc: 'We employ precision milling technology that allows for fine control over the grind size, resulting in a consistent product quality tailored to specific market demands. This advanced machinery minimizes waste and heat.',
      img: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1200&q=60',
    },
    {
      title: 'Automated Packaging Lines',
      desc: 'High-speed packaging lines ensure product integrity and shelf-readiness with integrated weight checks, hygienic handling, and secure seals to maintain product freshness from facility to market.',
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=60',
    },
    {
      title: 'Scheduled Delivery',
      desc: "Frequently utilized by most of our customers, this service has been essential to success on many occasions. When it comes to all of our services, you can count on us to take care of your every need. We pride ourselves on our exceptional customer service, and guarantee you'll love working with our team. Let us know how we can assist you today.",
      img: '/surya-grain.jpg/Scheduled%20Delivery.webp',
    },
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16">
        {technologies.map((item, idx) => (
          <FadeIn
            key={item.title}
            className={`mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-8 sm:grid-cols-2 sm:items-start`}
            delay={idx * 80}
          >
            <img
              className={`${idx % 2 === 0 ? 'order-2 sm:order-1' : 'order-2'} aspect-[16/10] w-full rounded-2xl object-cover shadow-md`}
              loading="lazy"
              src={item.img}
              alt={item.title}
            />
            <div className={`${idx % 2 === 0 ? 'order-1 sm:order-2' : 'order-1'} max-w-prose text-center sm:text-left`}>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 sm:mt-3 text-gray-600 text-sm sm:text-base leading-6">{item.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
