'use client';

import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Media from './Media';
import { EASE } from './motion/ease';
import { urlFor } from '@/sanity/lib/image';
import type { Photo } from '@/lib/types';

interface LightboxProps {
  photos: Pick<Photo, 'id' | 'image' | 'alt'>[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
  /** Names the dialog for screen readers. */
  label: string;
  caption: ReactNode;
  /** Shows a strip of every photo under the large one. */
  thumbnails?: boolean;
}

export default function Lightbox({ photos, index, onIndex, onClose, label, caption, thumbnails = false }: LightboxProps) {
  const photo = photos[index];
  const touchStartX = useRef<number | null>(null);
  const total = photos.length;
  const activeThumb = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeThumb.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);

  const prev = useCallback(() => onIndex((index - 1 + total) % total), [index, total, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % total), [index, total, onIndex]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'ArrowRight') next();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, prev, next]);

  if (!photo) return null;

  // Rendered into <body> so page transitions can never offset this full-screen layer.
  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}: ${label}`}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/95 text-ivory"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 50) (delta > 0 ? prev : next)();
      }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm text-ivory/70">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close photo viewer"
          className="rounded-full p-2 hover:bg-ivory/10"
          autoFocus
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative mx-auto min-h-0 w-full max-w-5xl flex-1 px-2 md:px-14" onClick={(e) => e.stopPropagation()}>
        <motion.div
          key={photo.id}
          className="relative h-full w-full"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <Media image={photo.image} alt={photo.alt} fit="contain" sizes="100vw" priority />
        </motion.div>
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-full p-2 hover:bg-ivory/10 md:block"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full p-2 hover:bg-ivory/10 md:block"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
          </>
        )}
      </div>

      {thumbnails && total > 1 && (
        <div className="mx-auto mt-3 flex max-w-full gap-2 overflow-x-auto px-4 py-1" onClick={(e) => e.stopPropagation()}>
          {photos.map((item, i) => (
            <button
              key={item.id}
              ref={i === index ? activeThumb : undefined}
              type="button"
              onClick={() => onIndex(i)}
              aria-label={`Show photo ${i + 1} of ${total}`}
              aria-current={i === index ? 'true' : undefined}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-md transition-opacity md:h-16 md:w-16 ${
                i === index ? 'ring-2 ring-ivory' : 'opacity-60 hover:opacity-100'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- already resized by Sanity */}
              <img
                src={urlFor(item.image).width(160).height(160).fit('crop').auto('format').url()}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="px-4 py-4 text-center" onClick={(e) => e.stopPropagation()}>
        {caption}
      </div>
    </motion.div>,
    document.body,
  );
}
