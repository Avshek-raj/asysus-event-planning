'use client';

import { useMemo, useState } from 'react';
import EventCard from './EventCard';
import GalleryGrid from './GalleryGrid';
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
            {WORK_FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === item
                    ? 'border-bronze-700 bg-bronze-700 text-ivory'
                    : 'border-ink/20 text-ink hover:border-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section container-x" aria-labelledby="events-heading">
        <h2 id="events-heading" className="heading-lg">
          Planned events
        </h2>
        {filteredEvents.length > 0 ? (
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-ink/70">No events match “{filter}” yet. Try another category.</p>
        )}
      </section>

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
            {filteredPhotos.length > 0 ? (
              <GalleryGrid key={filter} photos={filteredPhotos} linkToEvent />
            ) : (
              <p className="text-ink/70">No photos in this category yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
