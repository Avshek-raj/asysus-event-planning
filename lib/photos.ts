import { categoryTags } from './utils';
import type { EventDiary, Photo, SanityImage } from './types';

/** Flattens events into one list of photos for the filterable gallery. */
export function buildPhotos(events: EventDiary[]): Photo[] {
  return events.flatMap((event) => {
    const fallbackTags = categoryTags(event.category);
    const images: SanityImage[] = event.gallery?.length ? event.gallery : event.coverImage ? [event.coverImage] : [];

    return images.map((image, index) => ({
      id: `${event._id}-${image._key ?? index}`,
      image,
      alt: image.alt || `${event.title}${event.venue ? `, ${event.venue}` : ''}`,
      tags: image.tag ? [image.tag] : fallbackTags,
      eventTitle: event.title,
      eventSlug: event.slug,
      seed: `${event._id}-${index}`,
    }));
  });
}
