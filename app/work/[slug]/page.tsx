import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, MapPin, MessageCircle } from 'lucide-react';
import EventCard from '@/components/EventCard';
import GalleryGrid from '@/components/GalleryGrid';
import Media from '@/components/Media';
import ButtonLink from '@/components/motion/ButtonLink';
import Parallax from '@/components/motion/Parallax';
import Reveal from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import { getAllEvents, getEventBySlug, getEventSlugs, getSettings } from '@/lib/data';
import { buildPhotos, eventPhoto } from '@/lib/photos';
import { formatDate, waLink } from '@/lib/utils';
import { urlFor } from '@/sanity/lib/image';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getEventSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: 'Event not found' };

  const cover = event.coverImage?.asset ? urlFor(event.coverImage).width(1200).height(630).fit('crop').url() : undefined;
  return {
    title: event.title,
    description: event.story?.slice(0, 160) || `${event.title}${event.venue ? ` at ${event.venue}` : ''}, planned by our team in Kathmandu.`,
    openGraph: cover ? { images: [{ url: cover, width: 1200, height: 630 }] } : undefined,
  };
}

export default async function EventPage({ params }: PageProps) {
  const { slug } = await params;
  const [event, settings, allEvents] = await Promise.all([getEventBySlug(slug), getSettings(), getAllEvents()]);
  if (!event) notFound();

  const cover = eventPhoto(event);
  const photos = buildPhotos([event]);
  const date = formatDate(event.eventDate);
  const more = allEvents.filter((item) => item.slug !== event.slug).slice(0, 3);

  return (
    <article>
      <header className="container-x pb-10 pt-24 md:pt-28">
        <Reveal>
          <Link href="/work" className="text-link text-sm">Back to all work</Link>
          {event.category && <p className="kicker mt-8">{event.category}</p>}
          <h1 className="heading-xl mt-2 max-w-4xl">{event.title}</h1>
          <dl className="mt-6 flex flex-col gap-2 text-ink/80 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {event.venue && (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Venue</dt>
                <MapPin aria-hidden className="h-4 w-4 text-bronze-700" />
                <dd>{event.venue}</dd>
              </div>
            )}
            {date && (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Date</dt>
                <CalendarDays aria-hidden className="h-4 w-4 text-bronze-700" />
                <dd>{date}</dd>
              </div>
            )}
          </dl>
        </Reveal>
      </header>

      {cover && (
        <Reveal className="container-x" delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand md:aspect-[16/8]">
            <Parallax>
              <Media
                image={cover}
                alt={`${event.title} cover photo`}
                priority
                sizes="(min-width: 1152px) 1100px, 100vw"
              />
            </Parallax>
          </div>
        </Reveal>
      )}

      {event.story && (
        <section className="container-x section !pb-8" aria-labelledby="story-heading">
          <Reveal className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16">
            <h2 id="story-heading" className="font-serif text-3xl">The story</h2>
            <p className="max-w-2xl whitespace-pre-line font-serif text-xl leading-relaxed md:text-2xl">{event.story}</p>
          </Reveal>
        </section>
      )}

      {photos.length > 0 && (
        <section className="container-x section" aria-labelledby="gallery-heading">
          <Reveal>
            <h2 id="gallery-heading" className="heading-lg">Gallery</h2>
          </Reveal>
          <div className="mt-10">
            <GalleryGrid photos={photos} />
          </div>
        </section>
      )}

      <section className="bg-sand/60 py-14 text-center md:py-20">
        <Reveal className="container-x">
          <h2 className="heading-lg mx-auto max-w-2xl">Want something like this for your event?</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="btn-primary">Book a Consultation</ButtonLink>
            <ButtonLink
              href={waLink(settings.whatsappNumber, `Namaste ${settings.agencyName}! I loved “${event.title}” and would like something similar.`)}
              external
              className="btn-whatsapp"
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </section>

      {more.length > 0 && (
        <section className="container-x section" aria-labelledby="more-heading">
          <Reveal>
            <h2 id="more-heading" className="heading-lg">More from our work</h2>
          </Reveal>
          <StaggerGrid className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((item) => (
              <StaggerItem key={item._id}>
                <EventCard event={item} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>
      )}
    </article>
  );
}
