import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getLaptopBySlug, getRelatedLaptops, laptops, COSMETIC_DESCRIPTIONS } from '@/data/laptops';
import ProductImage from '@/components/ProductImage';
import ProductCard from '@/components/ProductCard';
import AddToCartPanel from '@/components/AddToCartPanel';
import TrustBar from '@/components/TrustBar';
import { formatPrice, calculateDiscount } from '@/lib/utils';

export function generateStaticParams() {
  return laptops.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const laptop = getLaptopBySlug(slug);
  if (!laptop) return { title: 'Laptop not found' };
  return {
    title: laptop.name,
    description: laptop.short_description,
  };
}

export default async function LaptopDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const laptop = getLaptopBySlug(slug);
  if (!laptop) notFound();

  const related = getRelatedLaptops(laptop);
  const discount = laptop.original_price
    ? calculateDiscount(laptop.price, laptop.original_price)
    : null;

  const specs: [string, string][] = [
    ['Brand', laptop.brand],
    ['Model', laptop.model],
    ['Processor', laptop.processor],
    ['RAM', `${laptop.ram_gb}GB`],
    ['Storage', laptop.ssd_gb >= 1024 ? `SSD ${laptop.ssd_gb / 1024}TB` : `SSD ${laptop.ssd_gb}GB`],
    ['Screen Size', laptop.screen_size],
    ['Resolution', laptop.resolution],
    ['Graphics Card', laptop.gpu],
    ['Keyboard layout', laptop.keyboard],
    ['Operating system', laptop.os],
    ['Color', laptop.color],
    ['Model release', String(laptop.year)],
    ['Cosmetic condition', laptop.cosmetic_state],
    ['Windows 11 supported', laptop.windows11_supported ? 'Yes' : 'No'],
  ];

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-xs text-gray-400 mb-5">
          <Link href="/laptops" className="hover:text-brand">Home</Link>
          <span className="mx-1">/</span>
          <Link href="/laptops" className="hover:text-brand">Laptops</Link>
          <span className="mx-1">/</span>
          <span className="text-gray-600">{laptop.brand}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="aspect-[4/3] p-6">
              <ProductImage laptop={laptop} className="w-full h-full" />
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="text-xs font-semibold text-brand uppercase tracking-wide">{laptop.brand}</span>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-ink mt-1 leading-tight">
              {laptop.name}
            </h1>

            <p className="text-gray-600 mt-3 leading-relaxed">{laptop.short_description}</p>

            <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-5">
              {laptop.original_price && (
                <p className="text-sm text-gray-400">
                  Original newprice{' '}
                  <span className="line-through">{formatPrice(laptop.original_price)}</span>
                  {discount && (
                    <span className="ml-2 inline-block bg-amber-400 text-slate-900 text-xs font-bold px-2 py-0.5 rounded-full">
                      Save {discount}%
                    </span>
                  )}
                </p>
              )}
              <div className="flex items-end gap-2 mt-1">
                <span className="font-heading text-4xl font-extrabold text-ink">{formatPrice(laptop.price)}</span>
                <span className="text-sm text-gray-400 mb-1.5">incl. VAT</span>
              </div>

              <div className="flex items-center gap-1.5 mt-2 text-sm">
                {laptop.in_stock ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-green-700 font-medium">In stock — shipping within 24h</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 rounded-full bg-gray-300" />
                    <span className="text-gray-500">Temporarily unavailable</span>
                  </>
                )}
              </div>

              <AddToCartPanel product={laptop} />

              <p className="text-xs text-gray-400 mt-3">Item number: #{laptop.sku}</p>
            </div>

            {/* Key specs quick list */}
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 mt-6 text-sm">
              {specs.slice(2, 10).map(([k, v]) => (
                <li key={k} className="flex justify-between gap-2 border-b border-gray-100 py-1.5">
                  <span className="text-gray-500">{k}</span>
                  <span className="text-ink font-medium text-right">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Description + full specs */}
        <div className="grid lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xl font-bold text-ink mb-3">Product description</h2>
            <p className="text-gray-600 leading-relaxed">{laptop.description}</p>

            <div className="mt-6 rounded-xl bg-brand/5 border border-brand/10 p-4">
              <p className="text-sm font-semibold text-ink">Cosmetic condition: {laptop.cosmetic_state}</p>
              <p className="text-sm text-gray-600 mt-1">{COSMETIC_DESCRIPTIONS[laptop.cosmetic_state]}</p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-ink mb-3">Specifications</h2>
            <table className="w-full text-sm">
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-gray-100">
                    <td className="py-2 text-gray-500">{k}</td>
                    <td className="py-2 text-ink font-medium text-right">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Related */}
        <div className="mt-14">
          <h2 className="font-heading text-xl font-bold text-ink mb-5">Similar laptops</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {related.map((l) => (
              <ProductCard key={l.slug} product={l} />
            ))}
          </div>
        </div>
      </div>

      <TrustBar />
    </>
  );
}
