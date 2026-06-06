'use client';

import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import ProductImage from '@/components/ProductImage';
import { formatPrice } from '@/lib/utils';

const FREE_SHIPPING_THRESHOLD = 100;

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6.95;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="font-heading text-2xl font-bold text-ink">Your shopping cart is empty</h1>
        <p className="text-gray-500 mt-2">Discover our range of refurbished laptops with warranty.</p>
        <Link href="/laptops" className="inline-block mt-6 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg px-6 py-3 transition-colors">
          View all laptops
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-heading text-3xl font-bold text-ink mb-6">Shopping cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.slug} className="flex gap-4 bg-white rounded-xl border border-gray-200 p-4">
              <Link href={product.product_url} className="w-28 h-20 rounded-lg overflow-hidden bg-white shrink-0 p-1">
                <ProductImage laptop={product} className="w-full h-full" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={product.product_url} className="font-medium text-ink hover:text-brand text-sm leading-snug line-clamp-2">
                  {product.name}
                </Link>
                <p className="text-xs text-gray-400 mt-1">#{product.sku}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center rounded-lg border border-gray-200">
                    <button onClick={() => updateQuantity(product.slug, quantity - 1)} className="px-2.5 py-1.5 text-gray-500 hover:text-ink">−</button>
                    <span className="w-8 text-center text-sm">{quantity}</span>
                    <button onClick={() => updateQuantity(product.slug, quantity + 1)} className="px-2.5 py-1.5 text-gray-500 hover:text-ink">+</button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-ink">{formatPrice(product.price * quantity)}</span>
                    <button onClick={() => removeItem(product.slug)} className="text-gray-300 hover:text-red-500" aria-label="Remove">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m1 0l-.6 12a1 1 0 01-1 .9H7.6a1 1 0 01-1-.9L6 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm text-gray-400 hover:text-red-500">Empty shopping cart</button>
        </div>

        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-28">
            <h2 className="font-heading font-bold text-ink mb-4">Overview</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span className="text-ink">{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="text-ink">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">{formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more until free shipping.</p>
              )}
            </div>
            <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between items-baseline">
              <span className="font-semibold text-ink">Total</span>
              <span className="font-heading text-2xl font-bold text-ink">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">incl. VAT</p>
            <button className="mt-4 w-full bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg py-3 transition-colors">
              Checkout
            </button>
            <p className="text-xs text-gray-400 text-center mt-3">Or pay safely afterwards on account</p>
          </div>
        </div>
      </div>
    </div>
  );
}
