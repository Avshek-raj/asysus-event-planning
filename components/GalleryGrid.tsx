'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Media from './Media';
import Lightbox from './Lightbox';
import HoverZoom from './motion/HoverZoom';
import Parallax from './motion/Parallax';
import { PhotoZoom, StaggerItem } from './motion/StaggerGrid';
import type { Photo } from '@/lib/types';

const ASPECTS = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[5/4]'];

interface GalleryGridProps {
  photos: Photo[];
  linkToEvent?: boolean;
  pageSize?: number;
}

export default function GalleryGrid({ photos, linkToEvent = false, pageSize = 18 }: GalleryGridProps) {
  const [visible, setVisible] = useState(pageSize);
  const [active, setActive] = useState<number | null>(null);

  if (photos.length === 0) return null;

  return (
    <>
      <div className="columns-2 gap-3 md:columns-3">
        {photos.slice(0, visible).map((photo, index) => (
          <StaggerItem key={photo.id} className="mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photo: ${photo.alt}`}
              className="group relative block w-full overflow-hidden rounded-md bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-600"
            >
              <div className={`relative ${ASPECTS[index % ASPECTS.length]}`}>
                <HoverZoom>
                  <PhotoZoom>
                    <Parallax>
                      <Media image={photo.image} alt={photo.alt} sizes="(min-width: 768px) 33vw, 50vw" />
                    </Parallax>
                  </PhotoZoom>
                </HoverZoom>
              </div>
            </button>
          </StaggerItem>
        ))}
      </div>

      {visible < photos.length && (
        <div className="mt-8 text-center">
          <motion.button
            type="button"
            className="btn-outline"
            whileTap={{ scale: 0.98 }}
            onClick={() => setVisible((v) => v + pageSize)}
          >
            Show more photos
          </motion.button>
        </div>
      )}

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            key="lightbox"
            photos={photos}
            index={active}
            onIndex={setActive}
            onClose={() => setActive(null)}
            label={photos[active].eventTitle}
            caption={
              <>
                <p className="font-serif text-xl">{photos[active].eventTitle}</p>
                {linkToEvent && (
                  <Link
                    href={`/work/${photos[active].eventSlug}`}
                    className="mt-1 inline-block text-sm text-ivory/80 underline underline-offset-4 hover:text-white"
                  >
                    View this event
                  </Link>
                )}
              </>
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
