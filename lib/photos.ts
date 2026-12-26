import { categoryTags } from './utils';
import type { EventDiary, Photo, SanityImage } from './types';

/** True when an image field really has an uploaded photo (cleared fields can leave an empty object behind). */
export function hasPhoto(image?: SanityImage | null): image is SanityImage {
  return Boolean(image?.asset);
}

/** The photo that represents an event: its cover, or else its first gallery photo. */
export function eventPhoto(event: EventDiary): SanityImage | undefined {
  return [event.coverImage, ...(event.gallery ?? [])].find(hasPhoto);
}

/** Flattens events into one list of photos for the filterable gallery. */
export function buildPhotos(events: EventDiary[]): Photo[] {
  return events.flatMap((event) => {
    const fallbackTags = categoryTags(event.category);
    const gallery = (event.gallery ?? []).filter(hasPhoto);
    const images = gallery.length ? gallery : [event.coverImage].filter(hasPhoto);

    return images.map((image, index) => ({
      id: `${event._id}-${image._key ?? index}`,
      image,
      alt: image.alt || `${event.title}${event.venue ? `, ${event.venue}` : ''}`,
      tags: image.tag ? [image.tag] : fallbackTags,
      eventTitle: event.title,
      eventSlug: event.slug,
    }));
  });
}
