import Image from 'next/image';
import { hotspotPosition, urlFor } from '@/sanity/lib/image';
import type { SanityImage } from '@/lib/types';

interface MediaProps {
  image?: SanityImage | null;
  alt: string;
  sizes?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
}

/**
 * Fills its (relatively positioned) parent with a Sanity photo. Always give the parent a size,
 * and check `hasPhoto` before rendering that parent so an empty frame is never shown.
 */
export default function Media({
  image,
  alt,
  sizes = '100vw',
  priority = false,
  fit = 'cover',
  className = '',
}: MediaProps) {
  if (!image?.asset) return null;

  // Original Sanity asset. `unoptimized` skips Next's /_next/image re-encode.
  const src = urlFor(image).url();
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized
      className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      style={{ objectPosition: fit === 'cover' ? hotspotPosition(image) : 'center' }}
    />
  );
}
