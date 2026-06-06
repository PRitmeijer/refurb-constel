'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Laptop } from '@/data/laptops';
import { useCart } from './CartProvider';

export default function AddToCartPanel({ product }: { product: Laptop }) {
  const { addItem, notifyCartAdd } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="mt-4 flex flex-col sm:flex-row gap-3">
      <div className="flex items-center rounded-lg border border-gray-200">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="px-3 py-2.5 text-gray-500 hover:text-ink"
          aria-label="Less"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-medium">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          className="px-3 py-2.5 text-gray-500 hover:text-ink"
          aria-label="More"
        >
          +
        </button>
      </div>

      <button
        type="button"
        disabled={!product.in_stock}
        onClick={() => {
          addItem(product, qty);
          notifyCartAdd(product, qty);
        }}
        className="flex-1 bg-brand hover:bg-brand-dark disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold rounded-lg px-6 py-3 transition-colors flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        Add to cart
      </button>

      <Link
        href="/cart"
        className="hidden sm:flex items-center justify-center rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-600 hover:border-brand hover:text-brand"
      >
        Shopping cart
      </Link>
    </div>
  );
}
