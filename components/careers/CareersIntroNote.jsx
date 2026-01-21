import FadeIn from 'components/atoms/fade-in';

export default function CareersIntroNote() {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <p className="text-gray-700 text-sm sm:text-base leading-7 sm:leading-8">
            Surya Pangan Lestari's business growth over a period of years has resulted in an increasing need in high quality human resources. If you are up to work in a challenging environment, please apply by sending your details and CV to{' '}
            <a href="mailto:splsgi@gmail.com" className="text-green-600 hover:text-green-700 font-medium">splsgi@gmail.com</a>.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
