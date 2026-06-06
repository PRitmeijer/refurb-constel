import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import Navbar from '@/components/Navbar';
import ConditionalFooter from '@/components/ConditionalFooter';
import ConstelIntegration from '@/components/ConstelIntegration';
import PrototypeNotice from '@/components/PrototypeNotice';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Refurb Laptops for sale | RefurbishedDirect',
    template: '%s | RefurbishedDirect',
  },
  description:
    'High-quality refurbished laptops, technically as good as new and considerably cheaper. Every laptop checked on more than 50 points, with warranty and a 30-day trial period.',
  keywords: ['refurbished laptop', 'second-hand laptop', 'macbook', 'dell', 'hp', 'lenovo'],
  openGraph: {
    siteName: 'RefurbishedDirect',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        {/* Demo site notice — shown on every page; fixed height so navbar sticks below */}
        <div className="bg-amber-400 text-slate-900 text-center text-xs sm:text-sm font-semibold py-2 px-4 sticky top-0 z-[60] min-h-10 flex items-center justify-center">
          This is a demo website: no real products, payments or orders.
          Please do not enter any real personal or payment details.
        </div>
        <CartProvider>
          <PrototypeNotice />
          <ConstelIntegration />
          <Navbar />
          <main>{children}</main>
          <ConditionalFooter />
        </CartProvider>
      </body>
    </html>
  );
}
