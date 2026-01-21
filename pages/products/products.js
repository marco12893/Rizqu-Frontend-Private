import { NextSeo } from 'next-seo';
import { getCanonicalUrl } from 'utils/seo';
import PartnerCTA from 'components/marketing/PartnerCTA';
import products from 'data/products';
import { useRouter } from 'next/router';
import ProductsHero from 'components/products/ProductsHero';
import ProductsGrid from 'components/products/ProductsGrid';

export default function Products() {
  const router = useRouter();
  const subjects = typeof router.query.subjects === 'string' ? router.query.subjects : '';
  return (
    <div className="min-h-screen bg-white">
      <NextSeo title="Products" canonical={getCanonicalUrl('/products')} />
      <ProductsHero />
      <ProductsGrid products={products} subjects={subjects} />
      <PartnerCTA />
    </div>
  );
}

