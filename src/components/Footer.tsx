import Link from 'next/link';

const columns = [
  {
    title: 'Customer service',
    links: [
      { label: 'Ordering and Paying', href: '#' },
      { label: 'Shipping and Delivery', href: '#' },
      { label: 'Return Policy', href: '#' },
      { label: 'Service and Warranty', href: '#' },
      { label: 'Safety and Privacy', href: '#' },
      { label: 'Right of withdrawal', href: '#' },
      { label: 'Terms and conditions', href: '#' },
      { label: 'RMA', href: '#' },
    ],
  },
  {
    title: 'Information',
    links: [
      { label: 'Contact', href: '#' },
      { label: 'About us', href: '#' },
      { label: 'Our story', href: '#' },
      { label: 'Reviews', href: '/laptops#reviews' },
      { label: 'FAQ', href: '/laptops#faq' },
      { label: 'ISO Certifications', href: '#' },
      { label: 'VAT Products', href: '#' },
      { label: 'Cosmetic condition', href: '#' },
      { label: 'Reseller', href: '#' },
    ],
  },
  {
    title: 'Laptops',
    links: [
      { label: 'Show all Laptops', href: '/laptops' },
      { label: 'Apple MacBooks', href: '/laptops?merk=Apple' },
      { label: 'Windows laptops', href: '/laptops' },
      { label: 'HP Laptops', href: '/laptops?merk=HP' },
      { label: 'Dell Laptops', href: '/laptops?merk=Dell' },
      { label: 'Lenovo Laptops', href: '/laptops?merk=Lenovo' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="font-heading font-extrabold text-white text-lg">
              Refurbished<span className="text-brand-light">Direct</span>
            </span>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              High-quality refurbished laptops, technically as good as new and considerably
              cheaper. With warranty and a 30-day trial period.
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs text-gray-400">
              <span>Also visit us at</span>
              <span className="hover:text-white cursor-pointer">YouTube</span>
              <span className="hover:text-white cursor-pointer">LinkedIn</span>
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white mb-3">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 space-y-2">
          <p className="text-xs text-gray-500">
            * All prices include VAT and shipping costs, unless otherwise stated.
          </p>
          <p className="text-xs text-gray-500">
            © 2026 RefurbishedDirect.com - All Rights Reserved. · Demo website, no real products, payments or orders.
          </p>
        </div>
      </div>
    </footer>
  );
}
