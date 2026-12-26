'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Flower2, MessageCircle, X } from 'lucide-react';
import { motion } from 'motion/react';
import ButtonLink from '@/components/motion/ButtonLink';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import { EASE } from '@/components/motion/ease';
import type { ServiceShowcaseItem } from '@/lib/types';
import { waLink } from '@/lib/utils';
import { hotspotPosition, urlFor } from '@/sanity/lib/image';

interface SetupGalleryProps {
  items: ServiceShowcaseItem[];
  whatsappNumber: string;
  layout: 'cards' | 'thumbnails';
  packageName?: string;
  dark?: boolean;
}

const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(145deg, #3b2a21, #92400e)',
  'linear-gradient(145deg, #1c1917, #b45309)',
  'linear-gradient(145deg, #d8c2a3, #92400e)',
  'linear-gradient(145deg, #5b3a29, #d9b27a)',
];

function packageLabel(tag?: string | null): string | null {
  if (!tag) return null;
  return tag === 'Custom' ? 'Custom Setup' : `${tag} Package`;
}

export default function SetupGallery({ items, whatsappNumber, layout, packageName, dark = false }: SetupGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex === null ? null : items[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  if (!items.length) return null;

  const badgeFor = (photo: ServiceShowcaseItem) => packageLabel(photo.packageTag ?? packageName);
  const photoName = (photo: ServiceShowcaseItem) => photo.title || photo.image?.alt || 'Event setup';

  return (
    <>
      <StaggerGrid
        className={
          layout === 'cards'
            ? 'mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
            : 'mt-6 grid grid-cols-2 gap-3'
        }
      >
        {items.map((photo, index) => {
          const label = badgeFor(photo);
          const alt = photo.image?.alt || photo.title;

          return (
            <StaggerItem as="article" key={photo._key ?? `${photo.title}-${index}`}>
              <button
                type="button"
                className="group relative block w-full overflow-hidden rounded-xl bg-sand text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-600"
                aria-label={`View ${photoName(photo)} photo`}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="relative block aspect-[4/3]">
                  {photo.image?.asset ? (
                    <Image
                      src={urlFor(photo.image).width(1600).auto('format').url()}
                      alt={alt}
                      fill
                      sizes={layout === 'cards' ? '(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw' : '(min-width: 1024px) 240px, 45vw'}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      style={{ objectPosition: hotspotPosition(photo.image) }}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ backgroundImage: PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length] }}
                    >
                      <Flower2 className="h-9 w-9 text-ivory/55" strokeWidth={1.2} />
                    </span>
                  )}
                  {label && (
                    <span className="absolute left-3 top-3 rounded-full border border-ivory/60 bg-ink/60 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-ivory backdrop-blur-sm">
                      {label}
                    </span>
                  )}
                </span>
                {layout === 'cards' && (
                  <span className="block p-4">
                    <span className="block font-serif text-xl font-medium">{photo.title}</span>
                    {photo.description && (
                      <span className="mt-2 block text-sm leading-relaxed text-ink/70">{photo.description}</span>
                    )}
                    {photo.startingPriceHint && (
                      <span className="mt-3 block text-sm font-medium text-bronze-700">{photo.startingPriceHint}</span>
                    )}
                  </span>
                )}
                {layout === 'thumbnails' && (
                  <span className={`block px-2 py-2 text-left text-sm font-medium ${dark ? 'text-ivory' : 'text-ink'}`}>
                    {photo.title}
                  </span>
                )}
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      {selectedPhoto &&
        createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Setup photo: ${photoName(selectedPhoto)}`}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink/95 text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={() => setSelectedIndex(null)}
          >
            <div className="flex items-center justify-end px-4 py-3">
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close setup photo"
                className="rounded-full p-2 hover:bg-ivory/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div
              className="relative mx-auto min-h-[45vh] w-full max-w-6xl flex-1 px-4"
              onClick={(event) => event.stopPropagation()}
            >
              {selectedPhoto.image?.asset ? (
                <Image
                  src={urlFor(selectedPhoto.image).width(2000).auto('format').url()}
                  alt={selectedPhoto.image.alt || selectedPhoto.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  style={{ objectPosition: hotspotPosition(selectedPhoto.image) }}
                  priority
                />
              ) : (
                <div
                  className="absolute inset-4 flex items-center justify-center rounded-xl"
                  style={{
                    backgroundImage:
                      PLACEHOLDER_GRADIENTS[(selectedIndex ?? 0) % PLACEHOLDER_GRADIENTS.length],
                  }}
                  role="img"
                  aria-label={selectedPhoto.image?.alt || selectedPhoto.title}
                >
                  <Flower2 aria-hidden className="h-16 w-16 text-ivory/55" strokeWidth={1.1} />
                </div>
              )}
            </div>
            <div className="mx-auto w-full max-w-3xl px-5 py-6 text-center" onClick={(event) => event.stopPropagation()}>
              {badgeFor(selectedPhoto) && (
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-bronze-400">
                  {badgeFor(selectedPhoto)}
                </p>
              )}
              <h2 className="font-serif text-2xl md:text-3xl">{photoName(selectedPhoto)}</h2>
              <ButtonLink
                href={waLink(
                  whatsappNumber,
                  `Hi, I saw the ${photoName(selectedPhoto)} photo under the ${badgeFor(selectedPhoto) ?? 'Custom Setup'} on your website and would like a similar setup. Could you share availability and pricing?`,
                )}
                external
                className="btn-whatsapp mt-5"
              >
                <MessageCircle aria-hidden className="h-4 w-4" /> Request This Setup on WhatsApp
              </ButtonLink>
            </div>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
