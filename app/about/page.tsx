import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import ButtonLink from '@/components/motion/ButtonLink';
import Parallax from '@/components/motion/Parallax';
import Reveal from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import Media from '@/components/Media';
import { getSettings, getSiteImages } from '@/lib/data';
import { hasPhoto } from '@/lib/photos';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About',
  description: 'Our story, our experience with Kathmandu venues, and why couples and companies choose us.',
};

const VALUES = [
  { title: 'Listen first', text: 'Every design starts with your family, your traditions and the way you want the day to feel.' },
  { title: 'Honest budgets', text: 'You see a clear quote before we begin, and we tell you early if something will not fit.' },
  { title: 'Calm on the day', text: 'Detailed timelines and a trained crew mean problems are solved before guests notice them.' },
  { title: 'Respect for tradition', text: 'We are comfortable with the rituals of Hindu, Buddhist and Newari ceremonies, and with blending them.' },
];

const REASONS = [
  'One team for planning, florals, staging and coordination',
  'Experience across the valley’s resorts, heritage courtyards, banquet halls and gardens',
  'Clear communication on WhatsApp, in Nepali and English',
  'Setup and teardown handled by our own crew',
  'Transparent starting prices for every package',
];

const VENUE_TYPES = [
  { name: 'Resorts at the valley’s edge', text: 'Open lawns and forest settings where weather planning and power layout matter most.' },
  { name: 'Heritage courtyards', text: 'Patan and Bhaktapur spaces with strict rules on fixings, where design has to work with the architecture.' },
  { name: 'Banquet halls and hotels', text: 'Fast, efficient load-ins with tight schedules and large guest counts.' },
];

export default async function AboutPage() {
  const [settings, images] = await Promise.all([getSettings(), getSiteImages()]);
  const storyPhoto = hasPhoto(images.aboutStory) ? images.aboutStory : null;

  return (
    <>
      <header className="container-x pb-6 pt-24 md:pt-28">
        <Reveal>
          <p className="kicker">About {settings.agencyName}</p>
          <h1 className="heading-xl mt-3 max-w-3xl">A Kathmandu team that treats your day as its own.</h1>
        </Reveal>
      </header>

      <section className="container-x section !pt-10" aria-labelledby="story-heading">
        <div className={storyPhoto ? 'grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16' : 'max-w-3xl'}>
          {storyPhoto && (
            <Reveal>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full bg-sand">
                <Parallax>
                  <Media
                    image={storyPhoto}
                    alt={storyPhoto.alt || `${settings.agencyName} at work`}
                    sizes="(min-width: 768px) 384px, 90vw"
                  />
                </Parallax>
              </div>
            </Reveal>
          )}
          <Reveal delay={0.1}>
            <h2 id="story-heading" className="heading-lg">Our story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
              <p>
                {settings.agencyName} began with a simple belief: a wedding in Kathmandu should feel unmistakably like
                the people getting married, not like a template from a catalogue.
              </p>
              <p>
                We started by styling family functions, and grew into a full planning and décor studio. Today we design
                and run weddings, receptions, corporate events and private celebrations across the valley.
              </p>
              <p>
                Our promise is simple: a thoughtful design, an honest price and a team that stays calm so you can enjoy
                every moment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand/60 py-16 md:py-24" aria-labelledby="venues-heading">
        <div className="container-x">
          <Reveal>
            <h2 id="venues-heading" className="heading-lg max-w-2xl">We know Kathmandu’s venues</h2>
            <p className="lede mt-4">
              Every venue has its own rules, loading routes and quirks. Our crew has worked across the valley and plans
              around them from the first site visit.
            </p>
          </Reveal>
          <StaggerGrid as="ul" className="mt-10 grid gap-8 md:grid-cols-3">
            {VENUE_TYPES.map((venue) => (
              <StaggerItem as="li" key={venue.name} className="border-t border-ink/25 pt-5">
                <h3 className="font-serif text-2xl font-medium">{venue.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{venue.text}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="container-x section" aria-labelledby="values-heading">
        <Reveal>
          <h2 id="values-heading" className="heading-lg">What we value</h2>
        </Reveal>
        <StaggerGrid as="dl" className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {VALUES.map((value) => (
            <StaggerItem key={value.title} className="border-t border-ink/25 pt-5">
              <dt className="font-serif text-2xl font-medium">{value.title}</dt>
              <dd className="mt-2 text-ink/75">{value.text}</dd>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <section className="bg-ink py-16 text-ivory md:py-24" aria-labelledby="why-heading">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <Reveal>
            <h2 id="why-heading" className="heading-lg">Why couples and companies choose us</h2>
          </Reveal>
          <StaggerGrid as="ul" className="space-y-4">
            {REASONS.map((reason) => (
              <StaggerItem as="li" key={reason} className="flex gap-3 border-b border-ivory/20 pb-4">
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-600" />
                <span className="text-lg text-ivory/90">{reason}</span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="container-x section text-center">
        <Reveal>
          <h2 className="heading-lg mx-auto max-w-2xl">Let’s plan something beautiful.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="btn-primary">Book a Consultation</ButtonLink>
            <ButtonLink href="/work" className="btn-outline">See our work</ButtonLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}
