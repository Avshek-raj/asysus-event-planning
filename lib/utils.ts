export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services & Packages' },
  { href: '/work', label: 'Our Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const WORK_FILTERS = ['All', 'Mandap', 'Stage', 'Entrance', 'Haldi & Mehendi', 'Corporate'] as const;
export type WorkFilter = (typeof WORK_FILTERS)[number];

export const EVENT_TYPES = [
  'Wedding',
  'Engagement',
  'Mehendi / Haldi',
  'Reception',
  'Corporate event',
  'Private celebration',
  'Something else',
] as const;

/** Which gallery filters an event belongs to when its photos have no explicit "Photo type". */
export function categoryTags(category?: string | null): string[] {
  switch (category) {
    case 'Mandap & Stage':
      return ['Mandap', 'Stage'];
    case 'Haldi & Mehendi':
      return ['Haldi & Mehendi'];
    case 'Corporate & Private':
      return ['Corporate'];
    default:
      return [];
  }
}

export function waLink(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

/** Indian-style digit grouping (1,50,000), which is how prices are written in Nepal. */
export function formatNPR(amount: number): string {
  return `NPR ${amount.toLocaleString('en-IN')}`;
}

export function formatDate(date?: string | null): string {
  if (!date) return '';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
