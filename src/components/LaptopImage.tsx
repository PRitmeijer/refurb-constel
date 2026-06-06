import { Brand } from '@/data/laptops';

const BRAND_TINT: Record<Brand, { lid: string; screen: string; accent: string }> = {
  Apple: { lid: '#c7ccd1', screen: '#1b2a32', accent: '#15af97' },
  Dell: { lid: '#1f2933', screen: '#0b1418', accent: '#2f7ec2' },
  HP: { lid: '#cfd6da', screen: '#10212a', accent: '#15af97' },
  Lenovo: { lid: '#23282c', screen: '#0b1014', accent: '#d33a3a' },
  Microsoft: { lid: '#c4cace', screen: '#15242c', accent: '#2f7ec2' },
};

interface LaptopImageProps {
  brand: Brand;
  model: string;
  className?: string;
}

/**
 * Lightweight inline SVG illustration used in place of real product photos.
 * Keeps the demo self-contained (no external image hosting needed) while still
 * looking clean and on-brand per manufacturer.
 */
export default function LaptopImage({ brand, model, className }: LaptopImageProps) {
  const tint = BRAND_TINT[brand];
  return (
    <svg
      viewBox="0 0 320 220"
      className={className}
      role="img"
      aria-label={`${brand} ${model}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`bg-${brand}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef2f1" />
        </linearGradient>
        <linearGradient id={`screen-${brand}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint.screen} />
          <stop offset="100%" stopColor="#243842" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" fill={`url(#bg-${brand})`} />
      {/* Screen */}
      <rect x="78" y="44" width="164" height="104" rx="8" fill={tint.lid} />
      <rect x="86" y="52" width="148" height="88" rx="4" fill={`url(#screen-${brand})`} />
      <circle cx="160" cy="49" r="1.6" fill="#6b7c84" />
      {/* On-screen brand accent */}
      <rect x="100" y="70" width="68" height="6" rx="3" fill={tint.accent} opacity="0.9" />
      <rect x="100" y="84" width="108" height="4" rx="2" fill="#ffffff" opacity="0.35" />
      <rect x="100" y="94" width="92" height="4" rx="2" fill="#ffffff" opacity="0.25" />
      <rect x="100" y="104" width="100" height="4" rx="2" fill="#ffffff" opacity="0.2" />
      {/* Base / keyboard */}
      <path d="M58 148 H262 L274 168 H46 Z" fill={tint.lid} />
      <rect x="140" y="150" width="40" height="6" rx="3" fill="#9aa6ac" />
      <text
        x="160"
        y="196"
        textAnchor="middle"
        fontFamily="Outfit, system-ui, sans-serif"
        fontSize="15"
        fontWeight="700"
        fill="#1b2a32"
      >
        {brand}
      </text>
    </svg>
  );
}
