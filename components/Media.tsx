import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { hotspotPosition, urlFor } from '@/sanity/lib/image';
import type { SanityImage } from '@/lib/types';

// Warm, on-brand gradients used wherever a real photo has not been uploaded yet.
const PALETTE: [string, string][] = [
  ['#3b2a21', '#92400E'],
  ['#1C1917', '#B45309'],
  ['#d8c2a3', '#92400E'],
  ['#efe4d2', '#b8956a'],
  ['#5b3a29', '#d9b27a'],
  ['#2b2420', '#8a6a4a'],
];

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(h);
}

interface MediaProps {
  image?: SanityImage | null;
  alt: string;
  seed?: string;
  sizes?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
  className?: string;
}

/**
 * Fills its (relatively positioned) parent with either the Sanity photo or, if there
 * is no photo yet, a tasteful gradient placeholder. Always give the parent a size.
 */
export default function Media({
  image,
  alt,
  seed = alt,
  sizes = '100vw',
  priority = false,
  fit = 'cover',
  className = '',
}: MediaProps) {
  if (image?.asset) {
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

  const [from, to] = PALETTE[hash(seed) % PALETTE.length];
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 flex items-center justify-center ${className}`}
      style={{ backgroundImage: `linear-gradient(145deg, ${from}, ${to})` }}
    >
      <Sparkles aria-hidden className="h-7 w-7 text-ivory/40" />
    </div>
  );
}
