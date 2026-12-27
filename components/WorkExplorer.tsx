'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import EventCard from './EventCard';
import GalleryGrid from './GalleryGrid';
import { EASE } from './motion/ease';
import { StaggerItem } from './motion/StaggerGrid';
import { buildPhotos } from '@/lib/photos';
import { categoryTags, WORK_FILTERS, type WorkFilter } from '@/lib/utils';
import type { EventDiary } from '@/lib/types';

export default function WorkExplorer({ events }: { events: EventDiary[] }) {
  const [filter, setFilter] = useState<WorkFilter>('All');

  const photos = useMemo(() => buildPhotos(events), [events]);

  const filteredPhotos = useMemo(
    () => (filter === 'All' ? photos : photos.filter((photo) => photo.tags.includes(filter))),
    [photos, filter],
  );

  const filteredEvents = useMemo(() => {
    if (filter === 'All') return events;
    return events.filter(
      (event) =>
        categoryTags(event.category).includes(filter) ||
        photos.some((photo) => photo.eventSlug === event.slug && photo.tags.includes(filter)),
    );
  }, [events, photos, filter]);

  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-ink/10 bg-ivory/95 backdrop-blur">
        <div className="container-x">
          <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-3">
            {WORK_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <motion.button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={active}
                  whileTap={{ scale: 0.97 }}
                  className={`relative shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active ? 'border-bronze-700' : 'border-ink/20 hover:border-ink'
                  }`}
                >
                  {/* The bronze pill glides between tabs (transform-based layout animation). */}
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-bronze-700"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                  <span className={`relative transition-colors duration-300 ${active ? 'text-ivory' : 'text-ink'}`}>{item}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="section container-x" aria-labelledby="events-heading">
        <h2 id="events-heading" className="heading-lg">
          Planned events
        </h2>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredEvents.map((event) => (
              <motion.div
                key={event._id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <StaggerItem>
                  <EventCard event={event} />
                </StaggerItem>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {filteredEvents.length === 0 && <p className="mt-6 text-ink/70">No events match “{filter}” yet. Try another category.</p>}
      </section>

      {photos.length > 0 && (
        <section className="border-t border-ink/10 bg-sand/60 py-16 md:py-24" aria-labelledby="photos-heading">
          <div className="container-x">
            <h2 id="photos-heading" className="heading-lg">
              Photo gallery
            </h2>
            <p className="mt-3 text-ink/70">
              {filteredPhotos.length} {filteredPhotos.length === 1 ? 'photo' : 'photos'}
              {filter !== 'All' ? ` in ${filter}` : ''}. Tap any photo to enlarge it.
            </p>
            <div className="mt-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={filter}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {filteredPhotos.length > 0 ? (
                    <GalleryGrid photos={filteredPhotos} linkToEvent />
                  ) : (
                    <p className="text-ink/70">No photos in this category yet.</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
