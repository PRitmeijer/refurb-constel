import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import LaptopBrowser from '@/components/LaptopBrowser';
import TrustBar from '@/components/TrustBar';
import { faq } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Refurb Laptops for sale | RefurbishedDirect',
  description:
    'Are you looking for a refurbished laptop for personal use, school, or business? We supply laptops from Apple, HP, Dell, and Lenovo, each checked on more than 50 points, with warranty and a 30-day trial period.',
};

const uspBullets = [
  'Refurbished laptops with i3, Intel Core i5, or Core i7 processor',
  'Well-known A-brands such as Apple, HP, Dell, and Lenovo',
  'Equipped with fast SSD storage',
  'We provide a 2 years warranty',
  'Delivered ready to use with a legitimate operating system',
];

const reviews = [
  {
    name: 'Sanne de Vries',
    text: 'Delivered quickly and the laptop looked as good as new. Great service and a fair price.',
    rating: 5,
  },
  {
    name: 'Mark Jansen',
    text: 'My laptop works flawlessly. Nice that it comes with warranty, that gives confidence.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    text: 'Got great advice via the chat. Found exactly the right laptop for my studies.',
    rating: 5,
  },
];

const checkPoints = [
  'Installing new parts (when necessary)',
  'Installing a properly functioning battery',
  'Thorough (internal) cleaning of the device',
  'A software update and hardware check',
  'Checking for traces of dust and moisture',
];

const benefits = [
  'Carefully tested on 50 technical points',
  'Most up-to-date software',
  '30-day trial period',
  'Free shipping',
  '3-year warranty on your refurbished Windows laptop',
  'Includes charging accessories',
];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < rating ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function LaptopsPage() {
  return (
    <>
      {/* Page header / intro */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="text-xs mb-5">
            <Link href="/laptops" className="text-brand hover:underline">Laptops</Link>
          </nav>
          <div className="grid md:grid-cols-[280px_1fr] gap-8 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/generic-laptop.webp"
              alt="Refurbished laptop"
              className="w-full max-w-xs mx-auto md:mx-0"
            />
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand">Refurbished Laptops</h1>
              <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                <p>
                  Are you looking for a refurbished laptop for personal use, school, or business? Then Refurbished
                  direct is the right place for you. We supply laptops from Apple, HP, Dell, and Lenovo. Every
                  refurbished laptop is checked on more than 50 points. This way, you can always be sure that your
                  refurb laptop is 100% technically sound. Choose refurbished? Then you choose the quality of new,
                  but at a more attractive price. A budget laptop for every wallet!
                </p>
                <ul className="space-y-1.5 list-disc pl-5 marker:text-gray-400">
                  {uspBullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Suspense fallback={<div className="py-20 text-center text-gray-400">Loading laptops…</div>}>
            <LaptopBrowser />
          </Suspense>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="font-heading text-2xl font-bold text-ink text-center">
            Read the independent reviews, we can&apos;t say it any better
          </h2>
          <p className="text-center text-sm text-gray-500 mt-2">Verified TrustPilot customer reviews</p>
          <div className="grid sm:grid-cols-3 gap-5 mt-8">
            {reviews.map((r) => (
              <div key={r.name} className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                <Stars rating={r.rating} />
                <p className="text-sm text-gray-700 mt-3 leading-relaxed">“{r.text}”</p>
                <p className="text-sm font-semibold text-ink mt-3">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 prose-content">
        <h2 id="what-is-refurbished">What is a refurbished laptop?</h2>
        <p>
          Maybe you&apos;ve heard of a refurbished laptop, but you don&apos;t know exactly what it is. Refurbished is the
          English term for renovated or refurbished. These laptops are cleaned, inspected, all data is removed, and they
          are fitted with the latest software before they go on sale. Nowadays, the hard drive or SSD is completely wiped
          and reinstalled with an official version of Windows or macOS.
        </p>
        <p>
          Refurbished laptops are often confused with a second-hand laptop. You usually buy a second-hand laptop directly
          from the previous owner without it being checked and without a warranty. A refurbished laptop from Refurbished
          direct comes with the latest official Windows or macOS software, and thanks to the refurbishment you buy an
          as-good-as-new laptop with warranty.
        </p>

        <h2>Buy a refurbished laptop</h2>
        <p>
          So, do you want to buy a refurbished laptop? Go for a Refurbished direct deal! Enjoy the many benefits such as an
          attractive price, fast delivery, a 30-day trial period, a 3-year warranty, and it&apos;s also better for the
          environment. What&apos;s more, we offer a wide range of Windows and Apple laptops in different brands, sizes,
          screen resolutions, conditions, etc. All laptops come with an official version of Windows or macOS. That way,
          you&apos;ll always find one that suits you!
        </p>

        <h2>What should you look out for when buying a refurbished laptop?</h2>
        <p>
          Are you unsure about the reliability of a refurbished laptop? Check whether the supplier has a quality mark for
          selling refurbished products. Suppliers with a quality mark are known for their reliable, high-quality refurbished
          Windows laptops in excellent condition. Also take a look at the points on which the device is checked before you
          buy it. Reviews from people who went before you can also provide useful insight. Always choose a supplier that
          offers at least a 3-year warranty on its products.
        </p>
        <p>For example, we check every device on the following points:</p>
        <ul>
          {checkPoints.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h2 id="kwaliteit">Benefits of buying a second-hand laptop from Refurbished direct</h2>
        <p>
          So our refurbished laptop is more affordable for your wallet, better for the environment, and without compromising
          on quality! Thanks to our careful testing, you&apos;ll enjoy your laptop for years to come. At Refurbished direct,
          you benefit from:
        </p>
        <ul>
          {benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <h2>Which refurbished laptops are available?</h2>
        <p>
          Do you prefer a specific brand? In our range you&apos;ll find laptops from Lenovo, HP, Apple, and Dell. All models
          are available directly from stock. So order your laptop before 20:00 and receive it at home the very next day! All
          laptops we offer are perfectly suited for emailing, viewing photos, or even editing video or photos, and they can
          last for years to come.
        </p>

        <h3>Refurbished HP laptops</h3>
        <p>
          Are you looking for a refurbished HP laptop that works fast and delivers outstanding performance? That&apos;s
          possible thanks to an Intel Core i3, i5, or even i7 processor! Refurbished direct only supplies refurbished
          notebooks from A-brands in business lines such as the HP ProBook and HP EliteBook series. This means a longer
          lifespan, higher performance, and often a sturdy chassis. HP has been delivering top-quality laptops for many years!
        </p>

        <h3>Refurbished Dell laptops</h3>
        <p>
          You&apos;re guaranteed quality when you choose a refurbished Dell computer! It&apos;s no coincidence they&apos;ve
          been the market leader over the past 10 years. Every laptop in our shop is fully checked for all kinds of issues
          and is always fitted with the latest software. That way, you get an &apos;excellent&apos; refurbished Dell laptop
          at an attractive price!
        </p>

        <h3>Refurbished Lenovo laptops</h3>
        <p>
          Do you choose a refurbished Lenovo laptop? Then you choose an optimal price-to-quality ratio. The keyboards are
          extremely comfortable to type on and Lenovo has an award-winning design. These laptops also meet the strictest
          reliability standards. At Refurbished direct you can buy a refurbished Lenovo laptop from just &euro;249!
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="font-heading text-2xl font-bold text-ink mb-6">FAQ - Refurbished laptops</h2>
          <div className="divide-y divide-gray-100 rounded-xl border border-gray-100">
            {faq.map((item) => (
              <details key={item.slug} className="group p-4">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="text-sm font-semibold text-ink pr-4">{item.question}</span>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div id="service">
        <TrustBar />
      </div>
    </>
  );
}
