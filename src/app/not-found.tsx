import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <p className="font-heading text-6xl font-extrabold text-brand">404</p>
      <h1 className="font-heading text-2xl font-bold text-ink mt-3">Page not found</h1>
      <p className="text-gray-500 mt-2">This page doesn&apos;t exist (anymore). Browse our range of refurbished laptops.</p>
      <Link href="/laptops" className="inline-block mt-6 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg px-6 py-3 transition-colors">
        Go to all laptops
      </Link>
    </div>
  );
}
