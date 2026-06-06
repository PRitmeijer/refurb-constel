export function formatPrice(price: number): string {
  return (
    '\u20ac' +
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  );
}

/** Splits a price into euros and cents so we can mimic the webshop price styling. */
export function priceParts(price: number): { euros: string; cents: string } {
  const euros = Math.floor(price);
  const cents = Math.round((price - euros) * 100);
  return {
    euros: new Intl.NumberFormat('en-US').format(euros),
    cents: cents.toString().padStart(2, '0'),
  };
}

export function calculateDiscount(price: number, originalPrice: number): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
