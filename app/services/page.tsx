import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, MessageCircle } from 'lucide-react';
import ButtonLink from '@/components/motion/ButtonLink';
import Reveal from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import SetupGallery from '@/components/SetupGallery';
import { getSettings } from '@/lib/data';
import { fallbackSettings } from '@/lib/fallback';
import type { ServiceShowcaseItem } from '@/lib/types';
import { formatNPR, waLink } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Services & Packages',
  description: 'Wedding functions, corporate and private events, and three decoration packages with starting prices in NPR.',
};

const FUNCTIONS = [
  { name: 'Mehendi', text: 'Colourful, relaxed setups with floor seating, canopies and hand-painted details for the bride and her family.' },
  { name: 'Haldi', text: 'Bright marigold and fresh-flower styling that is photo-ready and easy for guests to enjoy.' },
  { name: 'Engagement', text: 'Elegant ring-ceremony stages, photo backdrops and welcome styling for an intimate evening.' },
  { name: 'Ceremony', text: 'Custom mandaps and aisles that respect your rituals, whether Hindu, Buddhist, Newari or a blend of traditions.' },
  { name: 'Reception', text: 'Grand stages, entrances and dining décor with lighting designed for guests, photos and dancing.' },
];

const PRIVATE_EVENTS = [
  'Corporate galas and annual dinners',
  'Product launches and brand activations',
  'Conferences, summits and award nights',
  'Birthdays, anniversaries and baby showers',
];

export default async function ServicesPage() {
  const settings = await getSettings();

  return (
    <>
      <header className="container-x pb-6 pt-24 md:pt-28">
        <Reveal>
          <p className="kicker">Services &amp; packages</p>
          <h1 className="heading-xl mt-3 max-w-3xl">Every function, designed as one story.</h1>
          <p className="lede mt-6">
            Plan a single ceremony or a week of celebrations. We design, build and manage the details so each function
            feels connected and nothing is left to chance.
          </p>
        </Reveal>
      </header>

      <section className="section container-x" aria-labelledby="lookbook-heading">
        <Reveal>
          <p className="kicker">The lookbook</p>
          <h2 id="lookbook-heading" className="heading-lg mt-2 max-w-2xl">See how your celebration could feel.</h2>
          <p className="lede mt-4">
            Browse ceremony, floral, entrance and event setups. Open a photo to ask us about creating something similar.
          </p>
        </Reveal>
        <SetupGallery
          items={settings.serviceShowcase}
          whatsappNumber={settings.whatsappNumber}
          layout="cards"
        />
      </section>

      <section className="section container-x" aria-labelledby="functions-heading">
        <Reveal>
          <h2 id="functions-heading" className="heading-lg">Wedding functions</h2>
        </Reveal>
        <StaggerGrid as="dl" className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
          {FUNCTIONS.map((item) => (
            <StaggerItem key={item.name} className="grid gap-2 py-6 md:grid-cols-[1fr_2.5fr] md:gap-10">
              <dt className="font-serif text-2xl font-medium">{item.name}</dt>
              <dd className="max-w-xl text-ink/75">{item.text}</dd>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      <section className="bg-sand/60 py-16 md:py-24" aria-labelledby="corporate-heading">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <Reveal>
            <h2 id="corporate-heading" className="heading-lg">Corporate &amp; private events</h2>
            <p className="mt-5 max-w-md text-ink/75">
              The same attention to design and timing, scaled to your guest list. We work with your brand, venue rules
              and schedule to deliver a polished event.
            </p>
          </Reveal>
          <StaggerGrid as="ul" className="space-y-4">
            {PRIVATE_EVENTS.map((item) => (
              <StaggerItem as="li" key={item} className="flex gap-3 border-b border-ink/15 pb-4">
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-700" />
                <span className="text-lg">{item}</span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section id="packages" className="section container-x scroll-mt-20" aria-labelledby="packages-heading">
        <Reveal>
          <p className="kicker">Decoration packages</p>
          <h2 id="packages-heading" className="heading-lg mt-2 max-w-2xl">Choose a starting point</h2>
          <p className="lede mt-4">
            Prices are starting rates for a single main-day event in the Kathmandu Valley. Your final quote depends on
            venue, guest count and design.
          </p>
        </Reveal>

        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
          {settings.packages.map((pkg, index) => {
            const dark = Boolean(pkg.highlighted);
            const sampleImages =
              pkg.sampleImages?.length ? pkg.sampleImages : fallbackSettings.packages[index]?.sampleImages ?? [];
            const packageLookbook: ServiceShowcaseItem[] = sampleImages.slice(0, 4).map((image, imageIndex) => ({
              _key: image._key ?? `${pkg.name}-sample-${imageIndex}`,
              title: image.caption || `${pkg.name} setup ${imageIndex + 1}`,
              image,
            }));
            return (
              <StaggerItem
                as="article"
                key={pkg._key ?? index}
                className={`relative flex flex-col rounded-2xl border p-7 md:p-8 ${
                  dark ? 'border-ink bg-ink text-ivory' : 'border-ink/15 bg-white'
                }`}
              >
                {dark && (
                  <p className="absolute -top-3 left-7 rounded-full bg-bronze-600 px-3 py-1 text-xs font-semibold text-white">
                    Most loved
                  </p>
                )}
                <h3 className="font-serif text-3xl font-medium">{pkg.name}</h3>
                <p className={`mt-4 text-sm ${dark ? 'text-ivory/70' : 'text-ink/60'}`}>Starting from</p>
                <p className="font-serif text-4xl font-medium">{formatNPR(pkg.startingPriceNPR)}</p>
                {pkg.description && (
                  <p className={`mt-4 text-sm leading-relaxed ${dark ? 'text-ivory/80' : 'text-ink/75'}`}>{pkg.description}</p>
                )}
                <SetupGallery
                  items={packageLookbook}
                  whatsappNumber={settings.whatsappNumber}
                  layout="thumbnails"
                  packageName={pkg.name}
                  dark={dark}
                />
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {(pkg.features ?? []).map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check aria-hidden className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? 'text-bronze-600' : 'text-bronze-700'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={waLink(
                    settings.whatsappNumber,
                    `Namaste ${settings.agencyName}! I’d like a quote for the ${pkg.name} decoration package.`,
                  )}
                  external
                  className="btn-whatsapp mt-8"
                >
                  <MessageCircle aria-hidden className="h-4 w-4" /> Get Quote on WhatsApp
                </ButtonLink>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <Reveal>
          <p className="mt-10 text-ink/75">
            Need something different? <Link href="/contact" className="text-link">Request a custom consultation</Link>.
          </p>
        </Reveal>
      </section>
    </>
  );
}
