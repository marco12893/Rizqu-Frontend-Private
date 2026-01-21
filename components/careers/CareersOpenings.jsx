import FadeIn from 'components/atoms/fade-in';
import { Button } from '@/components/atoms/button';

export default function CareersOpenings({ jobOpenings }) {
  return (
    <section className="py-16 hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Current Openings</h2>
            <div className="w-20 h-1 bg-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Explore our current job opportunities and find the perfect fit for your skills and experience.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                      <div className="mt-1 flex items-center text-sm text-gray-500">
                        <span>{job.type}</span>
                        <span className="mx-2">•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <Button
                      href={`/careers/${job.id}`}
                      color="green"
                      className="mt-4 sm:mt-0"
                    >
                      <span className="flex items-center">
                        View Details
                        <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </span>
                    </Button>
                  </div>
                  <p className="mt-3 text-gray-600">{job.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              Don't see a position that matches your skills?{' '}
              <a href="/contact" className="text-green-600 hover:text-green-800 font-medium">Send us your resume</a>
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
