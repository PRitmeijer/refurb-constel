'use client';

import { useState } from 'react';
import { Laptop, laptopImageSrc } from '@/data/laptops';
import LaptopImage from './LaptopImage';

/**
 * Renders the real studio product photo for a laptop, falling back to the inline
 * SVG illustration if the image file is not present (e.g. before assets are copied
 * into /public/images). This keeps the UI from ever showing a broken image.
 */
export default function ProductImage({
  laptop,
  className,
}: {
  laptop: Laptop;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = laptopImageSrc(laptop);

  if (failed || !src) {
    return <LaptopImage brand={laptop.brand} model={laptop.model} className={className} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={laptop.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className ?? ''} object-contain`}
    />
  );
}
