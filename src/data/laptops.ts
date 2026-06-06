export type Brand = 'Apple' | 'Dell' | 'HP' | 'Lenovo' | 'Microsoft';

export type CosmeticState =
  | 'Good'
  | 'Very good'
  | 'Excellent'
  | 'Refurbished by manufacturer'
  | 'New';

export type OperatingSystem =
  | 'Windows 11'
  | 'Windows 11 Pro'
  | 'macOS Ventura 13.0'
  | 'macOS Sonoma 14.0'
  | 'macOS Sequoia 15.0'
  | 'Chrome OS';

export interface Laptop {
  name: string;
  slug: string;
  brand: Brand;
  model: string;
  processor: string;
  /** Coarse processor family used for filtering, e.g. "QuadCore i5". */
  processor_family: string;
  ram_gb: number;
  ssd_gb: number;
  /** Human label, e.g. "14 inch (35.56 cm)". */
  screen_size: string;
  screen_inches: number;
  touchscreen: boolean;
  resolution: string;
  gpu: string;
  keyboard: string;
  os: OperatingSystem;
  cosmetic_state: CosmeticState;
  color: string;
  year: number;
  price: number;
  /** Original retail ("new price"). Omitted means no compare-at price. */
  original_price?: number;
  in_stock: boolean;
  /** Stock keeping unit shown on the card, mirrors the real shop format. */
  sku: string;
  rating: number;
  windows11_supported: boolean;
  short_description: string;
  description: string;
  /** Real studio product photo under /public/images. */
  image: string;
  product_url: string;
}

export const COSMETIC_STATES: CosmeticState[] = [
  'Good',
  'Very good',
  'Excellent',
  'Refurbished by manufacturer',
  'New',
];

export const COSMETIC_DESCRIPTIONS: Record<CosmeticState, string> = {
  Good: 'Visible signs of use, but technically fully reliable. The most affordable choice.',
  'Very good': 'Light wear visible, but in tidy condition overall. Technically 100% sound.',
  Excellent: 'Almost no signs of use. Screen and housing look very neat.',
  'Refurbished by manufacturer': 'Reconditioned by the manufacturer to a like-new standard.',
  New: 'Brand new, unused condition.',
};

export const laptops: Laptop[] = [
  {
    name: 'HP - Elite X2 1013 G3 - Intel QuadCore i5-8350U - 16GB Ram - SSD 256GB - 13" (33,02 cm) touchscreen - Windows 11 Pro - No keyboard',
    slug: 'hp-elite-x2-1013-g3-i5-16gb-256gb-no-keyboard',
    brand: 'HP',
    model: 'Elite X2 1013 G3',
    processor: 'Intel Core i5-8350U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '13 inch Touchscreen (33,02 cm)',
    screen_inches: 13,
    touchscreen: true,
    resolution: '3000x2000 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'No keyboard',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Silver',
    year: 2018,
    price: 189,
    original_price: 2199,
    in_stock: true,
    sku: '26684/8/2276719',
    rating: 4.4,
    windows11_supported: true,
    short_description:
      'Compact 2-in-1 with a detachable screen and sharp 3K touchscreen. Ideal as a light work and travel tablet.',
    description:
      'The HP Elite X2 1013 G3 combines a tablet and a laptop in one. The 13-inch 3000x2000 touchscreen is razor sharp and the QuadCore i5 with 16GB of memory handles office tasks with ease. Fully checked on more than 50 points and delivered ready to use with Windows 11 Pro. Please note: this model is delivered without a keyboard.',
    image: '/images/hp-elite-x2-nokb.webp',
    product_url: '/laptops/hp-elite-x2-1013-g3-i5-16gb-256gb-no-keyboard',
  },
  {
    name: 'Dell - Latitude 5300 - Intel I5 8365U - 16GB Ram - SSD 256G - 13.3" (33.78 cm) touchscreen - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-5300-i5-16gb-256gb-touch',
    brand: 'Dell',
    model: 'Latitude 5300',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '13.3 inch Touchscreen (33.78 cm)',
    screen_inches: 13.3,
    touchscreen: true,
    resolution: '1920x1080 pixels',
    gpu: 'Intel HD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Black',
    year: 2019,
    price: 209,
    original_price: 1099,
    in_stock: true,
    sku: '26328/8/2276001',
    rating: 4.5,
    windows11_supported: true,
    short_description:
      'Business 13.3-inch with Full HD touchscreen and a sturdy magnesium chassis. Reliable and portable.',
    description:
      'The Dell Latitude 5300 is a business favourite: light, sturdy and energy efficient. The Full HD touchscreen is pleasant to work with and the i5 with 16GB RAM and a fast 256GB SSD ensure a smooth experience. Sourced from the corporate market, thoroughly refurbished and delivered with a 2-year warranty.',
    image: '/images/dell-latitude-5400.webp',
    product_url: '/laptops/dell-latitude-5300-i5-16gb-256gb-touch',
  },
  {
    name: 'HP - Chromebook 11A G8 EE - AMD A4-9120C - 4GB Ram - SSD 32GB - 11.6" (29,46 cm) - Gray - Qwerty US',
    slug: 'hp-chromebook-11a-g8-ee-4gb-32gb',
    brand: 'HP',
    model: 'Chromebook 11A G8 EE',
    processor: 'AMD A4-9120C',
    processor_family: 'AMD A4-9120C',
    ram_gb: 4,
    ssd_gb: 32,
    screen_size: '11.6 inch (29.46 cm)',
    screen_inches: 11.6,
    touchscreen: false,
    resolution: '1366x768 pixels',
    gpu: 'AMD Radeon R4',
    keyboard: 'Qwerty US',
    os: 'Chrome OS',
    cosmetic_state: 'Very good',
    color: 'Gray',
    year: 2020,
    price: 219,
    original_price: 369,
    in_stock: true,
    sku: '26512/1/2276793',
    rating: 4.3,
    windows11_supported: false,
    short_description:
      'Lightweight and affordable Chromebook for browsing, email and school. Long battery life and instant boot.',
    description:
      'The HP Chromebook 11A G8 EE is a compact 11.6-inch laptop running Chrome OS. Perfect for web browsing, email, online documents and schoolwork, with a long battery life and near-instant start-up. Refurbished, cleaned and delivered ready to use.',
    image: '/images/hp-chromebook.webp',
    product_url: '/laptops/hp-chromebook-11a-g8-ee-4gb-32gb',
  },
  {
    name: 'Dell - Latitude 7400 - Intel QuadCore I5 8365U - 8GB Ram - 256GB SSD - 14" (35,56 cm) touchscreen - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-7400-i5-8gb-256gb-touch',
    brand: 'Dell',
    model: 'Latitude 7400',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 8,
    ssd_gb: 256,
    screen_size: '14 inch Touchscreen (35.56 cm)',
    screen_inches: 14,
    touchscreen: true,
    resolution: '1920x1080 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Black',
    year: 2019,
    price: 239,
    original_price: 1249,
    in_stock: true,
    sku: '26758/8/2276586',
    rating: 4.6,
    windows11_supported: true,
    short_description:
      'Premium business 14-inch with slim bezels, touchscreen and excellent build quality.',
    description:
      'The Dell Latitude 7400 is a flagship business ultrabook with thin bezels and a 14-inch Full HD touchscreen. The QuadCore i5, 8GB RAM and fast 256GB SSD keep day-to-day work fluid. Checked on more than 50 points and delivered with Windows 11 Pro and a 2-year warranty.',
    image: '/images/dell-latitude-7400.webp',
    product_url: '/laptops/dell-latitude-7400-i5-8gb-256gb-touch',
  },
  {
    name: 'Dell - Latitude 5400 - Intel I5 8365U - 16GB Ram - SSD 256GB - 14" (35.36 cm) - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-5400-i5-16gb-256gb',
    brand: 'Dell',
    model: 'Latitude 5400',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '14 inch (35.56 cm)',
    screen_inches: 14,
    touchscreen: false,
    resolution: '1920x1080 pixels',
    gpu: 'Intel HD Graphics 620',
    keyboard: 'Qwerty US International',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Very good',
    color: 'Black',
    year: 2019,
    price: 239,
    original_price: 1099,
    in_stock: true,
    sku: '26391/8/2276019',
    rating: 4.7,
    windows11_supported: true,
    short_description:
      'Robust 14-inch business workhorse with 16GB RAM. A dependable all-rounder for the office.',
    description:
      'The Dell Latitude 5400 is a reliable 14-inch business laptop built for everyday productivity. With a QuadCore i5, 16GB of RAM and a 256GB SSD it comfortably handles multitasking, email and documents. Thoroughly refurbished and delivered ready to use with Windows 11 Pro.',
    image: '/images/dell-latitude-5400.webp',
    product_url: '/laptops/dell-latitude-5400-i5-16gb-256gb',
  },
  {
    name: 'Dell - Latitude 5410 - Intel I5 8365U - 16GB Ram - SSD 256GB - 14" (35.56 cm) - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-5410-i5-8365u-16gb-256gb',
    brand: 'Dell',
    model: 'Latitude 5410',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '14 inch (35.56 cm)',
    screen_inches: 14,
    touchscreen: false,
    resolution: '1920x1080 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Black',
    year: 2020,
    price: 255,
    original_price: 1049,
    in_stock: true,
    sku: '26470/8/2276010',
    rating: 4.5,
    windows11_supported: true,
    short_description:
      'Modern 14-inch Latitude with 16GB RAM and fast SSD. Great value for business and study.',
    description:
      'The Dell Latitude 5410 is a modern 14-inch business laptop with a QuadCore i5, 16GB RAM and a 256GB SSD. A great-value all-rounder for office work, study and home use. Refurbished, checked on more than 50 points and delivered with Windows 11 Pro.',
    image: '/images/dell-latitude-5410.webp',
    product_url: '/laptops/dell-latitude-5410-i5-8365u-16gb-256gb',
  },
  {
    name: 'Dell - Latitude 5410 - Intel I5 10310U - 16GB Ram - SSD 256GB - 14" (35.36 cm) - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-5410-i5-10310u-16gb-256gb',
    brand: 'Dell',
    model: 'Latitude 5410',
    processor: 'Intel Core i5-10310U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '14 inch (35.56 cm)',
    screen_inches: 14,
    touchscreen: false,
    resolution: '1920x1080 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Black',
    year: 2020,
    price: 255,
    original_price: 1049,
    in_stock: true,
    sku: '18585/8/2263571',
    rating: 4.5,
    windows11_supported: true,
    short_description:
      'Latitude 5410 with 10th-gen i5, 16GB RAM and SSD. Reliable, secure and ready for Windows 11.',
    description:
      'This Dell Latitude 5410 features a 10th-generation QuadCore i5, 16GB of RAM and a 256GB SSD for snappy everyday performance. A secure, durable 14-inch business laptop, fully refurbished and delivered ready to use with Windows 11 Pro.',
    image: '/images/dell-latitude-5410.webp',
    product_url: '/laptops/dell-latitude-5410-i5-10310u-16gb-256gb',
  },
  {
    name: 'HP - Elite X2 1013 G3 - Intel QuadCore i5-8350U - 8GB Ram - SSD 256GB - 13" (33,02 cm) touchscreen - Windows 11 Pro - Qwerty US',
    slug: 'hp-elite-x2-1013-g3-i5-8gb-256gb',
    brand: 'HP',
    model: 'Elite X2 1013 G3',
    processor: 'Intel Core i5-8350U',
    processor_family: 'QuadCore i5',
    ram_gb: 8,
    ssd_gb: 256,
    screen_size: '13 inch Touchscreen (33,02 cm)',
    screen_inches: 13,
    touchscreen: true,
    resolution: '3000x2000 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Silver',
    year: 2018,
    price: 265,
    original_price: 2099,
    in_stock: true,
    sku: '26420/8/2276127',
    rating: 4.4,
    windows11_supported: true,
    short_description:
      'Premium 2-in-1 with a sharp 3K touchscreen and included keyboard. A flexible work tablet.',
    description:
      'The HP Elite X2 1013 G3 is a premium 2-in-1 with a stunning 3000x2000 touchscreen and an included keyboard. The QuadCore i5 with 8GB RAM and a 256GB SSD makes it ideal for office work on the go. Fully refurbished and delivered ready to use with Windows 11 Pro.',
    image: '/images/hp-elite-x2.webp',
    product_url: '/laptops/hp-elite-x2-1013-g3-i5-8gb-256gb',
  },
  {
    name: 'HP - Elitebook 840 G6 - Intel I5 8365U - 16GB Ram - 256GB SSD - 14" (35.56 cm) - Windows 11 Pro - Qwerty US',
    slug: 'hp-elitebook-840-g6-i5-16gb-256gb',
    brand: 'HP',
    model: 'Elitebook 840 G6',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 16,
    ssd_gb: 256,
    screen_size: '14 inch (35.56 cm)',
    screen_inches: 14,
    touchscreen: false,
    resolution: '1920x1080 pixels',
    gpu: 'Intel HD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Good',
    color: 'Silver',
    year: 2019,
    price: 275,
    original_price: 1749,
    in_stock: true,
    sku: '26676/8/2263161',
    rating: 4.7,
    windows11_supported: true,
    short_description:
      'Iconic business 14-inch with premium build, 16GB RAM and fast SSD. Reliable and well-equipped.',
    description:
      'The HP EliteBook 840 G6 is one of the most popular business laptops ever made: slim, sturdy and well-equipped. With a QuadCore i5, 16GB of RAM and a 256GB SSD it flies through office work. Refurbished, checked on more than 50 points and delivered with Windows 11 Pro and a 2-year warranty.',
    image: '/images/hp-elitebook.webp',
    product_url: '/laptops/hp-elitebook-840-g6-i5-16gb-256gb',
  },
  {
    name: 'Dell - Latitude 7400 - Intel QuadCore I5 8365U - 8GB Ram - 256GB SSD - 14" (35,56 cm) touchscreen - Windows 11 Pro - Qwerty US',
    slug: 'dell-latitude-7400-i5-8gb-256gb-touch-vg',
    brand: 'Dell',
    model: 'Latitude 7400',
    processor: 'Intel Core i5-8365U',
    processor_family: 'QuadCore i5',
    ram_gb: 8,
    ssd_gb: 256,
    screen_size: '14 inch Touchscreen (35.56 cm)',
    screen_inches: 14,
    touchscreen: true,
    resolution: '1920x1080 pixels',
    gpu: 'Intel UHD Graphics 620',
    keyboard: 'Qwerty US',
    os: 'Windows 11 Pro',
    cosmetic_state: 'Very good',
    color: 'Black',
    year: 2019,
    price: 275,
    original_price: 1249,
    in_stock: true,
    sku: '26761/8/2276583',
    rating: 4.6,
    windows11_supported: true,
    short_description:
      'Premium 14-inch business ultrabook with touchscreen, in very good cosmetic condition.',
    description:
      'The Dell Latitude 7400 is a flagship business ultrabook with a 14-inch Full HD touchscreen and slim design. In very good cosmetic condition, with a QuadCore i5, 8GB RAM and a 256GB SSD. Thoroughly refurbished and delivered ready to use with Windows 11 Pro.',
    image: '/images/dell-latitude-7400.webp',
    product_url: '/laptops/dell-latitude-7400-i5-8gb-256gb-touch-vg',
  },
];

/** Returns the product photo for a laptop, with a safe fallback. */
export function laptopImageSrc(l: Laptop): string {
  return l.image || '/images/generic-laptop.webp';
}

export function getLaptopBySlug(slug: string): Laptop | undefined {
  return laptops.find((l) => l.slug === slug);
}

export function getRelatedLaptops(current: Laptop, count = 4): Laptop[] {
  return laptops
    .filter((l) => l.slug !== current.slug)
    .sort((a, b) => {
      const aScore = (a.brand === current.brand ? 2 : 0) + (a.model === current.model ? 1 : 0);
      const bScore = (b.brand === current.brand ? 2 : 0) + (b.model === current.model ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, count);
}
