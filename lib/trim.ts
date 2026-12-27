import { cache } from 'react';
import { urlFor } from '@/sanity/lib/image';
import type { SanityImage } from './types';

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const SAMPLE_WIDTH = 800;

/** Finds the part of a picture inside its blank margins, in pixels of a picture `fullWidth` wide. */
export async function contentBox(file: Buffer, fullWidth: number, fullHeight: number): Promise<Box | null> {
  const { default: sharp } = await import('sharp');
  const { width: sampleWidth } = await sharp(file).metadata();
  const { info } = await sharp(file).trim({ threshold: 20 }).toBuffer({ resolveWithObject: true });
  const scale = fullWidth / sampleWidth;
  const left = Math.max(0, Math.floor(-(info.trimOffsetLeft ?? 0) * scale));
  const top = Math.max(0, Math.floor(-(info.trimOffsetTop ?? 0) * scale));
  const width = Math.min(fullWidth - left, Math.ceil(info.width * scale));
  const height = Math.min(fullHeight - top, Math.ceil(info.height * scale));
  return width > 0 && height > 0 ? { left, top, width, height } : null;
}

const measure = cache(async (ref: string): Promise<Box | null> => {
  // Refs look like image-<id>-<width>x<height>-<format>. SVGs cannot be cropped by Sanity.
  const size = ref.match(/-(\d+)x(\d+)-(?!svg)\w+$/);
  if (!size) return null;
  try {
    const url = urlFor({ asset: { _ref: ref } }).width(SAMPLE_WIDTH).fit('max').format('png').url();
    const response = await fetch(url, { cache: 'force-cache' });
    if (!response.ok) return null;
    return await contentBox(Buffer.from(await response.arrayBuffer()), Number(size[1]), Number(size[2]));
  } catch (error) {
    console.warn('[logo] Could not trim the margins, using the picture as uploaded.', error);
    return null;
  }
});

/** Null when the picture should be used as it is, including when it was cropped by hand in the Studio. */
export async function findContent(image: SanityImage): Promise<Box | null> {
  const ref = image.asset?._ref;
  return ref && !image.crop ? measure(ref) : null;
}
