import ProductCard from './ProductCard';
import FadeIn from 'components/atoms/fade-in';
import { Button } from 'components/atoms/button';

export default function ProductsGrid({ products, subjects }) {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Products</h2>
          <div className="mt-2 h-1 w-20 bg-primary mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <FadeIn key={product.slug} delay={Math.min(idx * 50, 300)}>
              <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary/20">
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 text-center w-full">
                    {product.name}
                  </h3>
                  
                  <Button
                    as="a"
                    href={`/products/${product.slug}${subjects ? `?subjects=${encodeURIComponent(subjects)}` : ''}`}
                    color="primary"
                    outline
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </Button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
