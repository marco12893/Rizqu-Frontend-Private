import FadeIn from 'components/atoms/fade-in';

export default function CompanyProfile() {
  return (
    <section className="bg-primary-light">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-1">
          <FadeIn>
            <div className="lg:col-span-1 mx-auto max-w-3xl text-center">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">
                Surya Grain Indonesia
              </h2>
              <p className="mt-3 sm:mt-4 text-gray-700 leading-7 sm:leading-8 text-sm sm:text-base">
                Surya Grain Indonesia is an agricultural company focused on the procurement, processing, and distribution of wheat, corn, rice, and other cereals.
                 We build strong partnerships with farmers, mills, and logistics partners to ensure consistent product quality and transparent traceability from upstream to downstream.
              </p>
              <p className="mt-3 sm:mt-4 text-gray-700 leading-7 sm:leading-8 text-sm sm:text-base">
                With inspection facilities and strict quality standards, we serve the needs of the food industry,
                animal feed, and manufacturing in both domestic and export markets. Our commitment to sustainability,
                food safety, and reliable supply chain is the foundation of every operational decision.
              </p>
              <p className="mt-3 sm:mt-4 text-gray-700 leading-7 sm:leading-8 text-sm sm:text-base">
                Our team consists of experienced professionals in commodity trading, 
                quality control, and supply chain management. 
                We believe long-term collaboration is the key to delivering the best value to our customers.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
