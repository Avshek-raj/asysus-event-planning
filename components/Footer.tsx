import Link from 'next/link';
import Logo from './Logo';
import ButtonLink from './motion/ButtonLink';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, telLink, waLink } from '@/lib/utils';
import type { SiteLogo, SiteSettings } from '@/lib/types';

export default function Footer({ settings, logo }: { settings: SiteSettings; logo: SiteLogo | null }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo logo={logo} name={settings.agencyName} onDark className="h-16" textClassName="text-3xl" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">{settings.tagline}</p>
          <ButtonLink href={waLink(settings.whatsappNumber, `Namaste ${settings.agencyName}! I’d like to plan an event.`)} external className="btn-whatsapp mt-6">
            Chat on WhatsApp
          </ButtonLink>
        </div>

        <nav aria-label="Footer">
          <p className="font-serif text-lg italic text-ivory/60">Explore</p>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ivory/85 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-serif text-lg italic text-ivory/60">Visit or call</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/85">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ivory/60" />
              <span className="whitespace-pre-line">{settings.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ivory/60" />
              <a href={telLink(settings.phone)} className="hover:text-white">
                {settings.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ivory/60" />
              <a href={`mailto:${settings.email}`} className="break-all hover:text-white">
                {settings.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-ivory/60" />
              <span>{settings.inquiryHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-ivory/60 sm:flex-row sm:justify-between">
          <p>
            © {year} {settings.agencyName}. All rights reserved.
          </p>
          <Link href="/studio" className="hover:text-ivory">
            Manage website
          </Link>
        </div>
      </div>
    </footer>
  );
}
