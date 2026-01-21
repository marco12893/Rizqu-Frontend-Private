import Link from 'next/link';
import { Button } from '@/components/atoms/button';

export default function ProductCard({ slug, name, desc, img, subjects }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary/20 h-full flex flex-col">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={img} 
          alt={name} 
          loading="lazy" 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-green-700 transition-colors duration-300">
          {name}
        </h3>
        <p className="mt-2 text-sm sm:text-[0.95rem] leading-6 text-gray-700">
          {desc}
        </p>
        <div className="mt-auto pt-4">
          <Button
            as={Link}
            href={{ pathname: `/products/${slug}`, query: subjects ? { subjects } : {} }}
            color="primary"
            className="w-full justify-center"
          >
            <span className="flex items-center">
              View Details
              <svg 
                className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
