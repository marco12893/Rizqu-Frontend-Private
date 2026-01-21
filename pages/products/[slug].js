import { NextSeo } from 'next-seo';
import Link from 'next/link';
import { useRouter } from 'next/router';
import products, { bySlug } from 'data/products';
import { getCanonicalUrl } from 'utils/seo';
import { Button } from '../../components/atoms/button';

export default function ProductDetail({ product }) {
  const router = useRouter();
  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Product not found</h1>
        <p className="mt-3 text-gray-600">The product you are looking for does not exist.</p>
        <Link href="/products/products" className="mt-6 inline-block text-primary hover:underline transition-colors duration-500">
          Back to Products
        </Link>
      </div>
    );
  }

  const { slug, name, img, longDescription, applications, desc } = product;
  const existingCSV = typeof router.query.subjects === 'string' ? router.query.subjects : '';
  const list = existingCSV ? existingCSV.split(',').map((t) => t.trim()).filter(Boolean) : [];
  const combinedCSV = [...list, name].join(',');

  return (
    <div className="min-h-screen bg-white">
      <NextSeo
        title={`${name} • Products`}
        description={desc}
        canonical={getCanonicalUrl(`/products/${slug}`)}
        openGraph={{ title: name, description: desc, images: [{ url: img, alt: name }] }}
      />

      <article className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10">

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
              <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-2">
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">{name}</h1>
            <p className="mt-3 text-sm sm:text-base text-gray-700">{desc}</p>

            <section className="mt-6">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900">Product description</h2>
              <p className="mt-2 text-gray-700 leading-7 sm:leading-8 text-sm sm:text-base">{longDescription}</p>
            </section>

            {Array.isArray(applications) && applications.length > 0 && (
              <section className="mt-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900">Typical applications</h3>
                <ul className="mt-2 list-disc pl-5 text-gray-700 text-sm sm:text-base space-y-1.5">
                  {applications.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button 
                href={`/contact?subjects=${encodeURIComponent(combinedCSV)}`}
                color="primary"
                className="w-full sm:w-auto"
              >
                Request Sample
              </Button>
              <Button 
                href={`/products/products${existingCSV ? `?subjects=${encodeURIComponent(existingCSV)}` : ''}`}
                color="dark"
                variant="outline"
                className="w-full sm:w-auto"
              >
                Explore more
              </Button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export async function getStaticPaths() {
  return {
    paths: products.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const product = bySlug(params.slug) || null;
  return {
    props: { product },
  };
}
