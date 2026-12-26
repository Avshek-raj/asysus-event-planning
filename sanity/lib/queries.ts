import { groq } from 'next-sanity';
import { LOOKBOOK_SLOTS } from '@/lib/lookbook';

const cardFields = groq`
  _id,
  title,
  "slug": slug.current,
  category,
  venue,
  eventDate,
  featured,
  story,
  coverImage
`;

const galleryFields = groq`{ _key, alt, tag, asset, hotspot, crop }`;

export const settingsQuery = groq`*[_type == "siteSettings"][0]{
  agencyName, tagline, phone, whatsappNumber, email, address, inquiryHours,
  packages[]{ _key, name, startingPriceNPR, description, features, highlighted },
  "serviceShowcase": serviceShowcase[]{
    _key, title, description, packageTag, startingPriceHint,
    "image": image{ asset, hotspot, crop, alt }
  },
  testimonials[]{ _key, clientName, eventType, quote }
}`;

export const siteImagesQuery = groq`*[_type == "siteImages"][0]{
  homeHero, aboutStory, ${LOOKBOOK_SLOTS.map((slot) => slot.field).join(', ')}
}`;

// Featured events first, then newest. Shows the latest 3 even if nothing is ticked "featured".
export const featuredEventsQuery = groq`*[_type == "eventDiary" && defined(slug.current)]
  | order(featured desc, eventDate desc)[0...3]{ ${cardFields} }`;

// Gallery is capped at 12 photos per event here to keep the /work page light.
// The full gallery is loaded on each event's own page.
export const allEventsQuery = groq`*[_type == "eventDiary" && defined(slug.current)]
  | order(eventDate desc){ ${cardFields}, "gallery": gallery[0...12]${galleryFields} }`;

export const eventBySlugQuery = groq`*[_type == "eventDiary" && slug.current == $slug][0]{
  ${cardFields}, "gallery": gallery${galleryFields}
}`;

export const eventSlugsQuery = groq`*[_type == "eventDiary" && defined(slug.current)].slug.current`;
