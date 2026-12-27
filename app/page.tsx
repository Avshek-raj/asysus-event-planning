import Link from 'next/link';
import { Briefcase, Flower2, Heart, MessageCircle, Quote } from 'lucide-react';
import EventCard from '@/components/EventCard';
import HeroCarousel from '@/components/HeroCarousel';
import Media from '@/components/Media';
import { HeroItem } from '@/components/motion/Hero';
import ButtonLink from '@/components/motion/ButtonLink';
import Reveal from '@/components/motion/Reveal';
import { PhotoZoom, StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import { getFeaturedEvents, getSettings, getSiteImages } from '@/lib/data';
import { eventPhoto, hasPhoto, uniquePhotos } from '@/lib/photos';
import { waLink } from '@/lib/utils';

export const revalidate = 60;

const SERVICES = [
  {
    icon: Heart,
    title: 'Wedding Planning',
    text: 'From the first family meeting to the last guest leaving, we plan and run every function so you can be present for it.',
  },
  {
    icon: Flower2,
    title: 'Floral & Stage Décor',
    text: 'Mandaps, stages, entrances and tablescapes designed around your colours, your venue and your families’ traditions.',
  },
  {
    icon: Briefcase,
    title: 'Corporate & Private Events',
    text: 'Galas, launches, anniversaries and intimate celebrations, delivered with calm, precise coordination.',
  },
];

const STEPS = [
  { title: 'Consultation', text: 'We talk through your vision, guest list, venue and budget, in person or on a call.' },
  { title: 'Concept & design', text: 'You receive a mood board, layout and a clear quote, and we refine them together.' },
  { title: 'Planning & coordination', text: 'We book vendors, schedule setup and keep every timeline in one place.' },
  { title: 'Event day', text: 'Our crew builds, styles and manages the day on site, then clears everything afterwards.' },
];

export default async function HomePage() {
  const [settings, events, images] = await Promise.all([getSettings(), getFeaturedEvents(), getSiteImages()]);
  // Set under "Website Images" in the Studio; until then, borrow the first event's photo.
  const chosen = [images.homeHero, ...(images.homeHeroMore ?? [])].filter(hasPhoto).map((image) => ({ image }));
  const heroImages = chosen.length
    ? uniquePhotos(chosen).map(({ image }) => image)
    : events.map(eventPhoto).filter(hasPhoto).slice(0, 1);
  const testimonials = settings.testimonials.slice(0, 3);
  const someHavePhotos = testimonials.some((t) => hasPhoto(t.photo));

  return (
    <>
      {/* Hero */}
      <HeroCarousel images={heroImages}>
        <div className="container-x pb-16 pt-24 md:py-28">
          <HeroItem as="p" className="kicker !text-ivory">Wedding &amp; event planners, Kathmandu</HeroItem>
          <HeroItem as="h1" delay={0.1} className="heading-xl mt-4 max-w-3xl">
            Your celebration, designed down to the last marigold.
          </HeroItem>
          <HeroItem as="p" delay={0.2} className="mt-6 max-w-xl text-base leading-relaxed text-ivory md:text-lg">
            {settings.agencyName} plans weddings and events across the Kathmandu Valley, with floral, stage and mandap
            design handled by one team from first sketch to final guest.
          </HeroItem>
          <HeroItem delay={0.3} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="btn-primary !bg-ivory !text-ink hover:!bg-bronze-600 hover:!text-ivory">
              Book a Consultation
            </ButtonLink>
            <ButtonLink
              href={waLink(settings.whatsappNumber, `Namaste ${settings.agencyName}! I’d like to plan an event.`)}
              external
              className="btn-outline-light"
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </HeroItem>
        </div>
      </HeroCarousel>

      {/* Services */}
      <section className="section container-x" aria-labelledby="services-heading">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal>
            <p className="kicker">What we do</p>
            <h2 id="services-heading" className="heading-lg mt-2">Three ways we can help</h2>
            <Link href="/services" className="text-link mt-6 inline-block">See services and packages</Link>
          </Reveal>
          <StaggerGrid as="ul" className="divide-y divide-ink/15 border-y border-ink/15">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <StaggerItem as="li" key={title} className="flex gap-5 py-7">
                <Icon aria-hidden className="mt-1 h-6 w-6 shrink-0 text-bronze-700" />
                <div>
                  <h3 className="font-serif text-2xl font-medium">{title}</h3>
                  <p className="mt-2 max-w-lg text-ink/75">{text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Featured events */}
      <section className="bg-sand/60 py-16 md:py-24" aria-labelledby="featured-heading">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <p className="kicker">Client diaries</p>
              <h2 id="featured-heading" className="heading-lg mt-2">Recently planned</h2>
            </Reveal>
            <Link href="/work" className="text-link">View all our work</Link>
          </div>
          <StaggerGrid className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => (
              <StaggerItem as="article" key={event._id}>
                <EventCard event={event} priority={index === 0 && heroImages.length === 0} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Process */}
      <section className="section container-x" aria-labelledby="process-heading">
        <Reveal>
          <p className="kicker">How it works</p>
          <h2 id="process-heading" className="heading-lg mt-2 max-w-2xl">A clear plan in four steps</h2>
        </Reveal>
        <StaggerGrid as="ol" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <StaggerItem as="li" key={step.title} className="border-t border-ink/25 pt-5">
              <span aria-hidden className="font-serif text-4xl text-bronze-700">{index + 1}</span>
              <h3 className="mt-3 font-serif text-2xl font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Testimonials */}
      <section className="bg-ink py-16 text-ivory md:py-24" aria-labelledby="testimonials-heading">
        <div className="container-x">
          <Reveal>
            <h2 id="testimonials-heading" className="heading-lg max-w-2xl">Kind words from our clients</h2>
          </Reveal>
          <StaggerGrid className="mt-12 grid gap-10 md:grid-cols-3">
            {testimonials.map((t, index) => (
              <StaggerItem as="figure" key={t._key ?? index} className="flex flex-col">
                {hasPhoto(t.photo) && (
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-xl bg-ivory/10">
                    <PhotoZoom>
                      <Media
                        image={t.photo}
                        alt={t.photo.alt || `${t.clientName}’s ${t.eventType || 'event'}`}
                        sizes="(min-width: 768px) 360px, 90vw"
                      />
                    </PhotoZoom>
                  </div>
                )}
                {/* Beside clients with photos, words alone fill a framed card, so no gap is left where a photo would be. */}
                <div
                  className={
                    someHavePhotos && !hasPhoto(t.photo)
                      ? 'flex flex-1 flex-col justify-center rounded-xl border border-ivory/15 bg-ivory/5 p-7 text-2xl lg:p-9 lg:text-3xl'
                      : 'flex-1 text-xl'
                  }
                >
                  <Quote aria-hidden className="h-7 w-7 shrink-0 text-bronze-600" />
                  <blockquote className="mt-4 font-serif leading-snug text-ivory/95">{t.quote}</blockquote>
                </div>
                <figcaption className="mt-5 border-t border-ivory/20 pt-4 text-sm">
                  <span className="font-semibold">{t.clientName}</span>
                  {t.eventType && <span className="text-ivory/60">, {t.eventType}</span>}
                </figcaption>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section container-x text-center">
        <Reveal>
          <h2 className="heading-lg mx-auto max-w-2xl">Planning something in Kathmandu? Let’s talk.</h2>
          <p className="lede mx-auto mt-4">Tell us your date and venue. We will reply within one working day.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="btn-primary">Book a Consultation</ButtonLink>
            <ButtonLink
              href={waLink(settings.whatsappNumber, `Namaste ${settings.agencyName}! I’d like to plan an event.`)}
              external
              className="btn-whatsapp"
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
