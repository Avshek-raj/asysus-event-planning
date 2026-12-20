import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import ButtonLink from '@/components/motion/ButtonLink';
import Reveal from '@/components/motion/Reveal';
import { getSettings } from '@/lib/data';
import { telLink, waLink } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book a consultation, call us, or message us on WhatsApp. Our office is in Kathmandu, Nepal.',
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <>
      <header className="container-x pb-6 pt-24 md:pt-28">
        <Reveal>
          <p className="kicker">Contact</p>
          <h1 className="heading-xl mt-3 max-w-3xl">Tell us about your event.</h1>
          <p className="lede mt-6">Share a few details and we will reply within one working day. Prefer to chat? WhatsApp is the fastest way.</p>
        </Reveal>
      </header>

      <section className="container-x section !pt-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-700" />
                <div>
                  <h2 className="font-serif text-xl font-medium">Office</h2>
                  <p className="mt-1 whitespace-pre-line text-ink/75">{settings.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-700" />
                <div>
                  <h2 className="font-serif text-xl font-medium">Phone</h2>
                  <a href={telLink(settings.phone)} className="mt-1 block text-ink/75 hover:text-bronze-700">{settings.phone}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-700" />
                <div>
                  <h2 className="font-serif text-xl font-medium">Email</h2>
                  <a href={`mailto:${settings.email}`} className="mt-1 block break-all text-ink/75 hover:text-bronze-700">{settings.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock aria-hidden className="mt-1 h-5 w-5 shrink-0 text-bronze-700" />
                <div>
                  <h2 className="font-serif text-xl font-medium">Inquiry hours</h2>
                  <p className="mt-1 text-ink/75">{settings.inquiryHours}</p>
                </div>
              </li>
            </ul>

            <ButtonLink
              href={waLink(settings.whatsappNumber, `Namaste ${settings.agencyName}! I’d like to plan an event.`)}
              external
              className="btn-whatsapp mt-10"
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> Chat on WhatsApp
            </ButtonLink>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm
              agencyName={settings.agencyName}
              whatsappNumber={settings.whatsappNumber}
              packageNames={settings.packages.map((p) => p.name)}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
