'use client';

import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/components/motion/usePrefersReducedMotion';
import type { SanityImage } from '@/lib/types';
import { hotspotPosition, urlFor } from '@/sanity/lib/image';

const SLIDE_SECONDS = 6;
const FADE_SECONDS = 1.6;
const WIDTHS = [900, 1600, 2400];

const slideUrl = (image: SanityImage, width: number) => urlFor(image).width(width).fit('max').auto('format').url();

/** The homepage opening section: photos cross-fade behind the headline. */
export default function HeroCarousel({ images, children }: { images: SanityImage[]; children: ReactNode }) {
  const total = images.length;
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Only the first photo loads with the page; each later one is fetched while the one before it shows.
  const [loaded, setLoaded] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const stopped = paused || reduced;

  useEffect(() => {
    const timer = setTimeout(() => setLoaded((n) => Math.max(n, Math.min(index + 2, total))), 1000);
    return () => clearTimeout(timer);
  }, [index, total]);

  useEffect(() => {
    if (stopped || total < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % total), SLIDE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [index, stopped, total]);

  const goTo = (target: number) => {
    const next = (target + total) % total;
    setLoaded((n) => Math.max(n, next + 1));
    setIndex(next);
  };

  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-ink text-ivory md:items-center"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || total < 2) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 50) goTo(index + (delta < 0 ? 1 : -1));
      }}
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        {total === 0 ? (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(180,83,9,0.55),transparent_60%),radial-gradient(ellipse_at_10%_90%,rgba(146,64,14,0.35),transparent_55%)]" />
        ) : (
          <>
            {images.slice(0, loaded).map((image, i) => {
              const active = i === index;
              return (
                <motion.div
                  key={image.asset?._ref ?? i}
                  className="absolute inset-0"
                  initial={i === 0 ? false : { opacity: 0 }}
                  animate={{ opacity: active ? 1 : 0 }}
                  transition={{ duration: FADE_SECONDS, ease: 'easeInOut' }}
                >
                  <img
                    src={slideUrl(image, 1600)}
                    srcSet={WIDTHS.map((width) => `${slideUrl(image, width)} ${width}w`).join(', ')}
                    sizes="max(100vw, 130vh)"
                    alt=""
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: hotspotPosition(image) }}
                  />
                </motion.div>
              );
            })}
            {/* Shade only where there is text, so the rest of the photo stays bright: low on phones and tablets, left on wider screens. */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/60 via-75% to-transparent xl:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/70 via-ink/60 via-55% to-transparent xl:block" />
            {/* Behind the menu. */}
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/75 via-ink/50 to-transparent" />
          </>
        )}
      </div>

      {children}

      {total > 1 && (
        <div className="absolute inset-x-0 bottom-4 md:bottom-8">
          <div role="group" aria-label="Opening photos" className="container-x flex items-center">
            {images.map((image, i) => (
              <button
                key={image.asset?._ref ?? i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1} of ${total}`}
                aria-current={i === index ? 'true' : undefined}
                className="group px-1 py-3 first:-ml-1"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    i === index ? 'w-8 bg-ivory' : 'w-4 bg-ivory/40 group-hover:bg-ivory/70'
                  }`}
                />
              </button>
            ))}
            {!reduced && (
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? 'Play photo slideshow' : 'Pause photo slideshow'}
                className="ml-2 rounded-full p-2 text-ivory/70 hover:text-ivory"
              >
                {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
