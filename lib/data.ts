import { sanityFetch } from '@/sanity/lib/client';
import {
  allEventsQuery,
  eventBySlugQuery,
  eventSlugsQuery,
  featuredEventsQuery,
  settingsQuery,
  siteImagesQuery,
} from '@/sanity/lib/queries';
import { fallbackEvents, fallbackSettings } from './fallback';
import { LOOKBOOK_SLOTS } from './lookbook';
import { buildPhotos, hasPhoto, uniquePhotos } from './photos';
import type { EventDiary, LookbookCard, SanityImage, SiteImages, SiteSettings } from './types';

/** Settings from Sanity, with any empty field filled in from the built-in defaults. */
export async function getSettings(): Promise<SiteSettings> {
  const remote = await sanityFetch<Partial<SiteSettings> | null>(settingsQuery, {}, null);
  const merged: SiteSettings = { ...fallbackSettings };
  if (!remote) return merged;

  const target = merged as unknown as Record<string, unknown>;
  for (const key of Object.keys(fallbackSettings) as (keyof SiteSettings)[]) {
    const value = remote[key];
    const isEmpty = value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
    if (!isEmpty) target[key] = value;
  }
  return merged;
}

export async function getSiteImages(): Promise<SiteImages> {
  return sanityFetch<SiteImages>(siteImagesQuery, {}, {});
}

/**
 * Services lookbook cards: the fixed ones first, then any extras. Cards without a photo are left out.
 * Opening a card shows its own photos followed by matching photos from events.
 * An extra named after a fixed card, or its event category or tag ("Wedding"), joins that card instead of repeating it.
 */
export async function getLookbook(settings: SiteSettings): Promise<LookbookCard[]> {
  const [images, events] = await Promise.all([getSiteImages(), getAllEvents()]);
  const eventPhotos = buildPhotos(events);

  const extras = settings.serviceShowcase.flatMap(({ _key, title, description, image }, index): LookbookCard[] => {
    if (!hasPhoto(image)) return [];
    const id = _key ?? `extra-${index}`;
    return [{ id, title, description, photos: [{ id, image, alt: image.alt || title }] }];
  });
  const joined = new Set<LookbookCard>();

  const fixed = LOOKBOOK_SLOTS.flatMap(({ field, title, description, related }): LookbookCard[] => {
    const cover = images[field];
    if (!hasPhoto(cover)) return [];
    const own = [cover, ...(images[`${field}More`] ?? []).filter(hasPhoto)].map((image: SanityImage, index) => ({
      id: `${field}-${image._key ?? index}`,
      image,
      alt: image.alt || title,
    }));
    const names = [title, ...Object.values(related)].map((name) => name.toLowerCase());
    const same = extras.filter((extra) => names.includes((extra.title ?? '').trim().toLowerCase()));
    same.forEach((extra) => joined.add(extra));
    const matching = eventPhotos
      .filter(
        (photo) =>
          ('category' in related && photo.category === related.category) ||
          ('tag' in related && photo.tags.includes(related.tag)),
      )
      .map(({ id, image, alt }) => ({ id, image, alt }));
    return [{ id: field, title, description, photos: uniquePhotos([...own, ...same.flatMap((extra) => extra.photos), ...matching]) }];
  });

  return [...fixed, ...extras.filter((extra) => !joined.has(extra))];
}

export async function getAllEvents(): Promise<EventDiary[]> {
  const events = await sanityFetch<EventDiary[]>(allEventsQuery, {}, []);
  return events.length ? events : fallbackEvents;
}

export async function getFeaturedEvents(): Promise<EventDiary[]> {
  const events = await sanityFetch<EventDiary[]>(featuredEventsQuery, {}, []);
  return events.length ? events : fallbackEvents.slice(0, 3);
}

export async function getEventBySlug(slug: string): Promise<EventDiary | null> {
  const event = await sanityFetch<EventDiary | null>(eventBySlugQuery, { slug }, null);
  if (event) return event;
  // Only serve sample events when the CMS has no real events yet.
  const all = await getAllEvents();
  return all.find((item) => item.slug === slug && item.isSample) ?? null;
}

export async function getEventSlugs(): Promise<string[]> {
  const slugs = await sanityFetch<string[]>(eventSlugsQuery, {}, []);
  return slugs.length ? slugs : fallbackEvents.map((event) => event.slug);
}
