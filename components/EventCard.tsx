import Link from 'next/link';
import Media from './Media';
import HoverZoom from './motion/HoverZoom';
import { PhotoZoom } from './motion/StaggerGrid';
import { eventPhoto } from '@/lib/photos';
import { formatDate } from '@/lib/utils';
import type { EventDiary } from '@/lib/types';

/** Event card with an arched photo, echoing a mandap doorway. Without a photo it is a simple text card. */
export default function EventCard({ event, priority = false }: { event: EventDiary; priority?: boolean }) {
  const date = formatDate(event.eventDate);
  const photo = eventPhoto(event);

  return (
    <Link href={`/work/${event.slug}`} className="group block focus-visible:outline-none">
      {photo && (
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-sand ring-bronze-600 group-focus-visible:ring-2">
          <HoverZoom>
            <PhotoZoom>
              <Media
                image={photo}
                alt={`${event.title}${event.venue ? ` at ${event.venue}` : ''}`}
                priority={priority}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
              />
            </PhotoZoom>
          </HoverZoom>
        </div>
      )}
      <div className={photo ? 'mt-5 text-center' : 'border-y border-ink/15 px-4 py-10 text-center'}>
        {event.category && <p className="font-serif text-lg italic text-bronze-700">{event.category}</p>}
        <h3 className="mt-1 font-serif text-2xl font-medium leading-tight group-hover:text-bronze-700">{event.title}</h3>
        {(event.venue || date) && (
          <p className="mt-2 text-sm text-ink/70">{[event.venue, date].filter(Boolean).join(', ')}</p>
        )}
      </div>
    </Link>
  );
}
