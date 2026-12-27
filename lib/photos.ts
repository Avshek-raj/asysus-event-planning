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

/** Drops repeats of the same uploaded photo, keeping the first. */
export function uniquePhotos<T extends { image: SanityImage }>(photos: T[]): T[] {
  const seen = new Set<string>();
  return photos.filter(({ image }) => {
    const ref = image.asset?._ref;
    if (!ref || seen.has(ref)) return false;
    seen.add(ref);
    return true;
  });
}

/** Flattens events into one list with every event photo: the full gallery, plus the cover if it is not in it. */
export function buildPhotos(events: EventDiary[]): Photo[] {
  return events.flatMap((event) => {
    const fallbackTags = categoryTags(event.category);
    const gallery = (event.gallery ?? []).filter(hasPhoto);
    const cover = [event.coverImage]
      .filter(hasPhoto)
      .filter((image) => !gallery.some((item) => item.asset?._ref === image.asset?._ref));

    return uniquePhotos(
      [...cover, ...gallery].map((image, index) => ({
        id: `${event._id}-${image._key ?? index}`,
        image,
        alt: image.alt || `${event.title}${event.venue ? `, ${event.venue}` : ''}`,
        tags: image.tag ? [image.tag] : fallbackTags,
        category: event.category,
        eventTitle: event.title,
        eventSlug: event.slug,
      })),
    );
  });
}
