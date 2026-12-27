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

// The [] is required: projecting a list without it returns null.
const galleryFields = groq`"gallery": gallery[]{ _key, alt, tag, asset, hotspot, crop }`;

export const settingsQuery = groq`*[_type == "siteSettings"][0]{
  agencyName, tagline, phone, whatsappNumber, email, address, inquiryHours,
  packages[]{ _key, name, startingPriceNPR, description, features, highlighted },
  "serviceShowcase": serviceShowcase[]{
    _key, title, description,
    "image": image{ asset, hotspot, crop, alt }
  },
  testimonials[]{ _key, clientName, eventType, quote, photo }
}`;

export const siteImagesQuery = groq`*[_type == "siteImages"][0]{
  "logo": logo{ asset, crop, hotspot, "isOpaque": asset->metadata.isOpaque }, logoLight, browserIcon,
  homeHero, homeHeroMore, aboutStory, ${LOOKBOOK_SLOTS.map((slot) => `${slot.field}, ${slot.field}More`).join(', ')}
}`;

// Featured events first, then newest. Shows the latest 3 even if nothing is ticked "featured".
export const featuredEventsQuery = groq`*[_type == "eventDiary" && defined(slug.current)]
  | order(featured desc, eventDate desc)[0...3]{ ${cardFields} }`;

export const allEventsQuery = groq`*[_type == "eventDiary" && defined(slug.current)]
  | order(eventDate desc){ ${cardFields}, ${galleryFields} }`;

export const eventBySlugQuery = groq`*[_type == "eventDiary" && slug.current == $slug][0]{
  ${cardFields}, ${galleryFields}
}`;

export const eventSlugsQuery = groq`*[_type == "eventDiary" && defined(slug.current)].slug.current`;
