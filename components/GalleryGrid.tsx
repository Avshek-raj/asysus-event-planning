'use client';

import { useState } from 'react';
import Media from './Media';
import Lightbox from './Lightbox';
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
          <button
            key={photo.id}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Open photo: ${photo.alt}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-md bg-sand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-600"
          >
            <div className={`relative ${ASPECTS[index % ASPECTS.length]}`}>
              <Media
                image={photo.image}
                alt={photo.alt}
                seed={photo.seed}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </button>
        ))}
      </div>

      {visible < photos.length && (
        <div className="mt-8 text-center">
          <button type="button" className="btn-outline" onClick={() => setVisible((v) => v + pageSize)}>
            Show more photos
          </button>
        </div>
      )}

      {active !== null && (
        <Lightbox photos={photos} index={active} onIndex={setActive} onClose={() => setActive(null)} linkToEvent={linkToEvent} />
      )}
    </>
  );
}
