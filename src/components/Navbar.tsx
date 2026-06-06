'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import { priceParts } from '@/lib/utils';

const topLinks = [
  { label: 'Laptops', href: '/laptops' },
  { label: 'Desktops', href: '#' },
  { label: 'iPads', href: '#' },
  { label: 'Smartphones', href: '#' },
  { label: 'Others', href: '#' },
  { label: 'What is refurbished?', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Business', href: '#' },
];

function Logo() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="flex items-center gap-2">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <rect width="34" height="34" rx="9" fill="#15af97" />
          <path d="M9 22V12h6.2c2.3 0 3.9 1.4 3.9 3.4 0 1.5-.9 2.6-2.3 3l2.6 3.6h-2.7l-2.3-3.3h-2.9V22H9zm2.5-5.3h3.4c1 0 1.7-.6 1.7-1.4 0-.9-.7-1.4-1.7-1.4h-3.4v2.8z" fill="#fff" />
          <path d="M21 22l3.4-10h2.3l-3.4 10z" fill="#9be7d4" />
        </svg>
        <span className="font-heading font-extrabold text-ink text-lg tracking-tight leading-none">
          Refurbished<span className="text-brand">Direct</span>
        </span>
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.webp"
      alt="RefurbishedDirect"
      onError={() => setFailed(true)}
      className="h-9 w-auto"
    />
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, subtotal, notification, dismissNotification } = useCart();
  const { euros, cents } = priceParts(subtotal);

  return (
    <header className="sticky top-10 z-50 bg-white border-b border-gray-100 shadow-sm">
      {/* Utility bar */}
      <div className="bg-ink text-white/90 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-end gap-5">
          <span className="flex items-center gap-1.5">
            <span className="inline-flex w-4 h-3 rounded-sm overflow-hidden border border-white/20">
              <span className="flex-1 bg-[#21468B]" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-[#AE1C28]" />
            </span>
            Nederland (EN)
            <svg className="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
          <span className="flex items-center gap-1">incl. VAT.
            <svg className="w-3 h-3 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
          <span className="hover:text-white cursor-pointer">Contact</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="shrink-0" aria-label="RefurbishedDirect">
            <Logo />
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="flex w-full items-stretch rounded-md border border-gray-300 overflow-hidden focus-within:border-brand">
              <input
                type="text"
                placeholder="Search products, blog entries and more"
                className="w-full bg-white outline-none text-sm px-3 py-2 text-ink placeholder:text-gray-400"
              />
              <button type="button" className="bg-brand hover:bg-brand-dark px-3 flex items-center justify-center" aria-label="Search">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5 shrink-0">
            <Link href="/assistant" className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand" aria-label="Compare">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </Link>
            <Link href="/cart" className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-brand">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              My account
            </Link>
            <div className="relative">
              <Link href="/cart" className="flex items-center gap-2 text-gray-700 hover:text-brand" aria-label="Shopping cart">
                <span className="relative">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-brand text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold leading-none">
                      {totalItems > 9 ? '9+' : totalItems}
                    </span>
                  )}
                </span>
                <span className="hidden sm:flex items-center gap-1.5 text-sm">
                  <span className="text-gray-600">Shopping cart</span>
                  <span className="font-semibold text-ink">&euro;{euros}.{cents}*</span>
                </span>
              </Link>

              {notification && (
                <div className="absolute top-full right-0 mt-3 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl p-3 animate-slide-down z-[200]">
                  <div className="absolute -top-1.5 right-3 w-3 h-3 bg-white border-l border-t border-gray-100 rotate-45" />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-400 font-medium">Added</p>
                      <p className="text-sm font-semibold text-ink truncate leading-snug">
                        {notification.product.model}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/cart"
                    onClick={dismissNotification}
                    className="mt-2.5 block w-full text-center text-xs font-semibold text-white bg-brand hover:bg-brand-dark rounded-xl py-2 transition-colors"
                  >
                    Go to cart
                  </Link>
                </div>
              )}
            </div>
            <button
              className="md:hidden p-1 text-gray-600"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>

        {/* Category strip */}
        <nav className="hidden md:flex items-center gap-5 h-11 border-t border-gray-100">
          <Link href="/laptops" className="text-brand" aria-label="Home">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10" />
            </svg>
          </Link>
          {topLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-xs font-semibold uppercase tracking-wide transition-colors hover:text-brand ${link.label === 'Laptops' ? 'text-brand' : 'text-gray-700'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {topLinks.map((link) => (
              <Link key={link.label} href={link.href} className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/cart" className="block py-2 text-sm text-gray-600" onClick={() => setMobileOpen(false)}>Shopping cart</Link>
          </div>
        </div>
      )}
    </header>
  );
}
