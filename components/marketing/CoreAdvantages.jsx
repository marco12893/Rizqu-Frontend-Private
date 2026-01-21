import { ShieldCheckIcon, BuildingOffice2Icon, Squares2X2Icon, BookmarkSquareIcon } from '@heroicons/react/24/outline';
import FadeIn from 'components/atoms/fade-in';
  
const items = [
  {
    title: 'Well-known Brand',
    description:
      'Trusted leader in agricultural grains, renowned for reliability and superior quality.',
    Icon: BookmarkSquareIcon,
  },
  {
    title: 'GACC Certification',
    description:
      'Strict adherence to global standards, ensuring product safety and quality.',
    Icon: ShieldCheckIcon,
  },
  {
    title: 'Production Capacity',
    description:
      'High-volume production capabilities meeting diverse market demands efficiently.',
    Icon: BuildingOffice2Icon,
  },
  {
    title: 'Quality Control',
    description:
      'Rigorous inspection and testing, guaranteeing consistency and excellence.',
    Icon: Squares2X2Icon,
  },
];

export default function CoreAdvantages() {
  return (
    <section className="bg-white pt-12 md:pt-14 pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-black">
              Our Core Advantages
            </h2>
          </FadeIn>
        </div>

        <div className="mx-auto mt-10 sm:mt-12 md:mt-14 grid max-w-6xl grid-cols-1 gap-6 md:gap-6 xl:gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch justify-items-stretch">
          {items.map(({ title, description, Icon }, idx) => (
            <FadeIn key={title} delay={idx * 60}>
              <div
                className="h-full flex flex-col items-center text-center rounded-2xl border border-gray-200 bg-white p-5 md:p-6 lg:p-7 shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-light">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 md:mt-5 text-base md:text-lg font-semibold text-black">{title}</h3>
                <p className="mt-2 text-sm md:text-base leading-6 md:leading-7 text-black/80">
                  {description}
                </p>
                <div className="mt-auto" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
