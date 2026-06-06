'use client';

import Link from 'next/link';
import { Laptop } from '@/data/laptops';
import { formatPrice } from '@/lib/utils';
import ProductImage from './ProductImage';

function ssdLabel(gb: number) {
  return gb >= 1024 ? `SSD ${gb / 1024}TB` : `SSD ${gb}GB`;
}

export default function ProductRow({ product }: { product: Laptop }) {
  const leftSpecs = [
    product.processor_family,
    `${product.ram_gb}GB`,
    product.gpu,
    product.cosmetic_state,
  ];
  const rightSpecs = [product.screen_size, ssdLabel(product.ssd_gb), product.keyboard];

  return (
    <div className="flex flex-col sm:flex-row gap-5 p-5 border-b border-gray-100 last:border-b-0">
      {/* Image */}
      <Link href={product.product_url} className="shrink-0 mx-auto sm:mx-0">
        <div className="w-40 h-40 bg-white flex items-center justify-center">
          <ProductImage laptop={product} className="w-full h-full" />
        </div>
      </Link>

      {/* Title + specs */}
      <div className="flex-1 min-w-0">
        <Link
          href={product.product_url}
          className="font-heading font-bold text-brand hover:underline leading-snug block"
        >
          {product.name}
        </Link>

        <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 text-sm text-gray-600">
          <ul className="space-y-1">
            {leftSpecs.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
          <ul className="space-y-1">
            {rightSpecs.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Price + actions */}
      <div className="sm:w-48 shrink-0 flex flex-col sm:items-end">
        <div className="flex items-baseline gap-1 sm:justify-end">
          <span className="font-heading text-2xl font-bold text-ink">{formatPrice(product.price)}</span>
        </div>
        <span className="text-[11px] text-gray-400">incl. VAT</span>

        <span className="text-sm text-green-700 font-medium mt-1">
          {product.in_stock ? 'In stock' : 'Temporarily unavailable'}
        </span>

        <Link
          href={product.product_url}
          className="mt-3 w-full text-center bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-md py-2 transition-colors"
        >
          View product
        </Link>
        <button
          type="button"
          className="mt-2 w-full text-center border border-gray-300 hover:border-brand hover:text-brand text-gray-600 text-sm font-medium rounded-md py-2 transition-colors"
        >
          Compare product
        </button>
      </div>
    </div>
  );
}
