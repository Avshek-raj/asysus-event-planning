import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from '../env';

const builder = createImageUrlBuilder({ projectId, dataset });

export const urlFor = (source: Parameters<typeof builder.image>[0]) => builder.image(source);

/** Converts Sanity's hotspot (0-1 coordinates) into a CSS object-position value. */
export function hotspotPosition(image?: { hotspot?: { x: number; y: number } | null } | null): string {
  return image?.hotspot ? `${image.hotspot.x * 100}% ${image.hotspot.y * 100}%` : 'center';
}
