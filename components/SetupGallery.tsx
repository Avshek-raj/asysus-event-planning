'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Images, MessageCircle } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import Lightbox from '@/components/Lightbox';
import ButtonLink from '@/components/motion/ButtonLink';
import { PhotoZoom, StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import type { LookbookCard } from '@/lib/types';
import { waLink } from '@/lib/utils';
import { hotspotPosition, urlFor } from '@/sanity/lib/image';

interface SetupGalleryProps {
  cards: LookbookCard[];
  whatsappNumber: string;
}

/** Keeps one or two photos from sitting beside empty columns. */
function gridColumns(count: number): string {
  if (count === 1) return 'max-w-2xl';
  return count === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
}

/** Lookbook cards. Opening one shows all of its related photos. */
export default function SetupGallery({ cards, whatsappNumber }: SetupGalleryProps) {
  const [open, setOpen] = useState<{ card: LookbookCard; index: number } | null>(null);

  if (!cards.length) return null;

  return (
    <>
      <StaggerGrid className={`mt-10 grid gap-6 ${gridColumns(cards.length)}`}>
        {cards.map((card) => {
          const [cover] = card.photos;
          const count = card.photos.length;

          return (
            <StaggerItem as="article" key={card.id}>
              <button
                type="button"
                className="group relative block w-full overflow-hidden rounded-xl bg-sand text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-600"
                aria-label={`View ${card.title}: ${count} ${count === 1 ? 'photo' : 'photos'}`}
                onClick={() => setOpen({ card, index: 0 })}
              >
                <span className="relative block aspect-[4/3]">
                  <PhotoZoom>
                    <Image
                      src={urlFor(cover.image).width(1600).auto('format').url()}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      style={{ objectPosition: hotspotPosition(cover.image) }}
                    />
                  </PhotoZoom>
                  {count > 1 && (
                    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-sm">
                      <Images aria-hidden className="h-3.5 w-3.5" /> {count} photos
                    </span>
                  )}
                </span>
                <span className="block p-4">
                  <span className="block font-serif text-xl font-medium">{card.title}</span>
                  {card.description && (
                    <span className="mt-2 block text-sm leading-relaxed text-ink/70">{card.description}</span>
                  )}
                </span>
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      <AnimatePresence>
        {open && (
          <Lightbox
            key="lookbook"
            photos={open.card.photos}
            index={open.index}
            onIndex={(index) => setOpen({ ...open, index })}
            onClose={() => setOpen(null)}
            label={open.card.title}
            thumbnails
            caption={
              <>
                <p className="font-serif text-xl">{open.card.title}</p>
                <ButtonLink
                  href={waLink(
                    whatsappNumber,
                    `Hi, I saw your ${open.card.title} photos on your website and would like a similar setup. Could you share availability and pricing?`,
                  )}
                  external
                  className="btn-whatsapp mt-3"
                >
                  <MessageCircle aria-hidden className="h-4 w-4" /> Request This Setup on WhatsApp
                </ButtonLink>
              </>
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
