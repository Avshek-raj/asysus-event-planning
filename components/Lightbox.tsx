'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Media from './Media';
import { EASE } from './motion/ease';
import type { Photo } from '@/lib/types';

interface LightboxProps {
  photos: Photo[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
  linkToEvent?: boolean;
}

export default function Lightbox({ photos, index, onIndex, onClose, linkToEvent = false }: LightboxProps) {
  const photo = photos[index];
  const touchStartX = useRef<number | null>(null);
  const total = photos.length;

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
      aria-label={`Photo ${index + 1} of ${total}: ${photo.eventTitle}`}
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
          <Media image={photo.image} alt={photo.alt} seed={photo.seed} fit="contain" sizes="100vw" priority />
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

      <div className="px-4 py-4 text-center" onClick={(e) => e.stopPropagation()}>
        <p className="font-serif text-xl">{photo.eventTitle}</p>
        {linkToEvent && (
          <Link href={`/work/${photo.eventSlug}`} className="mt-1 inline-block text-sm text-ivory/80 underline underline-offset-4 hover:text-white">
            View this event
          </Link>
        )}
      </div>
    </motion.div>,
    document.body,
  );
}
