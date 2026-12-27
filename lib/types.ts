import type { LookbookField } from './lookbook';

export interface SanityImage {
  _key?: string;
  asset?: { _ref: string; _type?: string } | null;
  hotspot?: { x: number; y: number; height?: number; width?: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  alt?: string | null;
  tag?: string | null;
}

/** A logo upload; `isOpaque` is worked out by Sanity and means the file has no transparent background. */
export interface LogoImage extends SanityImage {
  isOpaque?: boolean | null;
}

export interface SiteLogo {
  src: string;
  onDark: { src: string; treatment: 'none' | 'white' | 'panel' };
}

/** One-off page photos set under "Website Images" in the Studio. */
export type SiteImages = Partial<Record<'homeHero' | 'aboutStory' | LookbookField, SanityImage | null>> &
  Partial<Record<'homeHeroMore' | `${LookbookField}More`, SanityImage[] | null>> &
  Partial<Record<'logo' | 'logoLight' | 'browserIcon', LogoImage | null>>;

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

export interface ServiceShowcaseItem {
  _key?: string;
  title: string;
  description?: string | null;
  image?: SanityImage | null;
}

/** A Services lookbook card with every photo shown when it is opened; the first one is on the card. */
export interface LookbookCard {
  id: string;
  title: string;
  description?: string | null;
  photos: Pick<Photo, 'id' | 'image' | 'alt'>[];
}

export interface Testimonial {
  _key?: string;
  clientName: string;
  eventType?: string | null;
  quote: string;
  /** Optional photo of the client's event. */
  photo?: SanityImage | null;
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
  category?: EventCategory | null;
  eventTitle: string;
  eventSlug: string;
}
