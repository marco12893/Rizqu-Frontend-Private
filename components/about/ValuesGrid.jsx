import { LightBulbIcon, UsersIcon, SparklesIcon, HeartIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import ValueCard from './ValueCard';
import FadeIn from 'components/atoms/fade-in';

export default function ValuesGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pb-16">
        <FadeIn>
          <h2 className="text-center text-xl font-semibold text-gray-900">Values That Drive Us</h2>
        </FadeIn>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: <ShieldCheckIcon className="h-7 w-7 text-primary" />,
              title: 'Integrity',
              text:
                'Doing the right thing, always. Honesty and accountability guide our decisions.',
            },
            {
              icon: <UsersIcon className="h-7 w-7 text-primary" />,
              title: 'Collaboration',
              text: 'We grow faster together — with partners, farmers, and customers.',
            },
            {
              icon: <LightBulbIcon className="h-7 w-7 text-primary" />,
              title: 'Innovation',
              text:
                'Relentlessly improving quality, processes, and customer experience.',
            },
            {
              icon: <HeartIcon className="h-7 w-7 text-primary" />,
              title: 'Customer Focus',
              text:
                'We listen, adapt, and deliver solutions tailored to your needs.',
            },
            {
              icon: <SparklesIcon className="h-7 w-7 text-primary" />,
              title: 'Excellence',
              text: 'High standards in every step, from sourcing to delivery.',
            },
            {
              icon: <UsersIcon className="h-7 w-7 text-primary" />,
              title: 'Sustainability',
              text:
                'Building a resilient future with responsible sourcing and operations.',
            },
          ].map((v, idx) => (
            <FadeIn key={v.title} delay={idx * 60}>
              <ValueCard icon={v.icon} title={v.title} text={v.text} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
