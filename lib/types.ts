import type { LookbookField } from './lookbook';

export interface SanityImage {
  _key?: string;
  asset?: { _ref: string; _type?: string } | null;
  hotspot?: { x: number; y: number; height?: number; width?: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  alt?: string | null;
  tag?: string | null;
}

/** One-off page photos set under "Website Images" in the Studio. */
export type SiteImages = Partial<Record<'homeHero' | 'aboutStory' | LookbookField, SanityImage | null>>;

export type EventCategory = 'Wedding' | 'Mandap & Stage' | 'Haldi & Mehendi' | 'Corporate & Private';

export interface EventDiary {
  _id: string;
  title: string;
  slug: string;
  category?: EventCategory | null;
  venue?: string | null;
  eventDate?: string | null;
  featured?: boolean | null;
  story?: string | null;
  coverImage?: SanityImage | null;
  gallery?: SanityImage[] | null;
  /** True for the built-in demo content shown before the first real event is added. */
  isSample?: boolean;
}

export interface PackageTier {
  _key?: string;
  name: string;
  startingPriceNPR: number;
  description?: string | null;
  features?: string[] | null;
  highlighted?: boolean | null;
}

export type PackageTag = 'Essential' | 'Signature' | 'Luxury' | 'Custom';

export interface ServiceShowcaseItem {
  _key?: string;
  title: string;
  description?: string | null;
  image?: SanityImage | null;
  packageTag?: PackageTag | null;
  startingPriceHint?: string | null;
}

export interface Testimonial {
  _key?: string;
  clientName: string;
  eventType?: string | null;
  quote: string;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  inquiryHours: string;
  packages: PackageTier[];
  serviceShowcase: ServiceShowcaseItem[];
  testimonials: Testimonial[];
}

export interface Photo {
  id: string;
  image: SanityImage;
  alt: string;
  tags: string[];
  eventTitle: string;
  eventSlug: string;
}
