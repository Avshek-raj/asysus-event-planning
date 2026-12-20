import Link from 'next/link';
import Media from './Media';
import HoverZoom from './motion/HoverZoom';
import { formatDate } from '@/lib/utils';
import type { EventDiary } from '@/lib/types';

/** Event card with an arched photo, echoing a mandap doorway. */
export default function EventCard({ event, priority = false }: { event: EventDiary; priority?: boolean }) {
  const date = formatDate(event.eventDate);

  return (
    <Link href={`/work/${event.slug}`} className="group block focus-visible:outline-none">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-sand ring-bronze-600 group-focus-visible:ring-2">
        <HoverZoom>
          <Media
            image={event.coverImage ?? event.gallery?.[0]}
            alt={`${event.title}${event.venue ? ` at ${event.venue}` : ''}`}
            seed={event._id}
            priority={priority}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
          />
        </HoverZoom>
      </div>
      <div className="mt-5 text-center">
        {event.category && <p className="font-serif text-lg italic text-bronze-700">{event.category}</p>}
        <h3 className="mt-1 font-serif text-2xl font-medium leading-tight group-hover:text-bronze-700">{event.title}</h3>
        {(event.venue || date) && (
          <p className="mt-2 text-sm text-ink/70">{[event.venue, date].filter(Boolean).join(', ')}</p>
        )}
      </div>
    </Link>
  );
}
