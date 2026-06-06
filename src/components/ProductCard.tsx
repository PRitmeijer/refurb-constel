'use client';

import Link from 'next/link';
import { Laptop } from '@/data/laptops';
import { priceParts, formatPrice } from '@/lib/utils';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Laptop;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { euros, cents } = priceParts(product.price);

  const specs = [
    product.processor_family,
    product.screen_size,
    `${product.ram_gb}GB`,
    `SSD ${product.ssd_gb >= 1024 ? `${product.ssd_gb / 1024}TB` : `${product.ssd_gb}GB`}`,
    product.gpu,
    product.keyboard,
    product.cosmetic_state,
  ];

  return (
    <div className="group relative flex flex-col bg-white rounded-xl border border-gray-200 hover:border-brand/40 hover:shadow-lg transition-all duration-200 overflow-hidden">
      {!product.in_stock && (
        <span className="absolute top-3 right-3 z-10 bg-gray-800 text-white text-[11px] font-semibold px-2 py-1 rounded-full">
          Temporarily sold out
        </span>
      )}

      <Link href={product.product_url} className="block">
        <div className="aspect-[4/3] bg-white p-3">
          <ProductImage laptop={product} className="w-full h-full" />
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-4">
        <Link href={product.product_url} className="block">
          <h3 className="font-heading font-semibold text-[15px] leading-snug text-ink group-hover:text-brand transition-colors line-clamp-3 min-h-[3.6rem]">
            {product.name}
          </h3>
        </Link>

        <ul className="mt-3 space-y-1 text-[13px] text-gray-600">
          {specs.map((spec, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <svg className="w-3.5 h-3.5 mt-0.5 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="line-clamp-1">{spec}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-3 border-t border-gray-100">
          {product.original_price && (
            <div className="flex items-baseline gap-1.5 text-xs text-gray-400">
              <span>Original newprice</span>
              <span className="line-through">{formatPrice(product.original_price)}</span>
            </div>
          )}
          <div className="flex items-end justify-between mt-0.5">
            <div className="flex items-start text-ink">
              <span className="text-lg font-semibold leading-none mt-0.5">&euro;</span>
              <span className="text-3xl font-bold font-heading leading-none tracking-tight">{euros}</span>
              <span className="text-base font-semibold leading-none mt-0.5">.{cents}</span>
            </div>
            <span className="text-[11px] text-gray-400 mb-0.5">incl. VAT</span>
          </div>

          <div className="flex items-center gap-1.5 mt-2 text-[12px]">
            {product.in_stock ? (
              <>
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-green-700 font-medium">In stock</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-gray-300" />
                <span className="text-gray-500">Temporarily unavailable</span>
              </>
            )}
          </div>

          <Link
            href={product.product_url}
            className="mt-3 w-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-lg py-2.5 transition-colors flex items-center justify-center gap-2"
          >
            View product
          </Link>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-gray-400">
            <span>#{product.sku}</span>
            <span className="hover:text-brand cursor-pointer">Compare product</span>
          </div>
        </div>
      </div>
    </div>
  );
}
