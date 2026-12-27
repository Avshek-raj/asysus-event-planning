'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import ButtonLink from './motion/ButtonLink';
import { EASE } from './motion/ease';
import type { SiteLogo } from '@/lib/types';
import { NAV_LINKS } from '@/lib/utils';

export default function Navbar({ agencyName, logo }: { agencyName: string; logo: SiteLogo | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  // On the homepage the bar floats transparent over the hero and turns solid once the hero is scrolled past.
  const solid = scrolled || !isHome;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > (isHome ? window.innerHeight - 96 : 8));
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  const desktopLinkClass = (href: string) => {
    const active = isActive(href);
    if (solid) return active ? 'text-bronze-700' : 'text-ink/80 hover:text-bronze-700';
    return active ? 'text-ivory underline decoration-1 underline-offset-8' : 'text-ivory/80 hover:text-ivory';
  };

  return (
    <header className={`${isHome ? 'fixed inset-x-0' : 'sticky'} top-0 z-50`}>
      {/* Solid ivory layer fades in/out (opacity only) so the bar never jumps. */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10 border-b border-ink/10 bg-ivory/90 backdrop-blur"
        initial={false}
        animate={{ opacity: solid ? 1 : 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      />

      <div className={`container-x flex h-16 items-center justify-between transition-colors duration-300 ${solid ? 'text-ink' : 'text-ivory'}`}>
        {/* On the homepage the light and dark logos cross-fade as the bar turns solid. */}
        <Link href="/" className="relative block shrink-0">
          {isHome && logo ? (
            <>
              <span aria-hidden={!solid} className={`block transition-opacity duration-300 ${solid ? 'opacity-100' : 'opacity-0'}`}>
                <Logo logo={logo} name={agencyName} />
              </span>
              <span aria-hidden={solid} className={`absolute inset-0 transition-opacity duration-300 ${solid ? 'opacity-0' : 'opacity-100'}`}>
                <Logo logo={logo} name={agencyName} onDark />
              </span>
            </>
          ) : (
            <Logo logo={logo} name={agencyName} />
          )}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.filter((l) => l.href !== '/').map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={`text-sm font-medium transition-colors duration-300 ${desktopLinkClass(link.href)}`}
            >
              {link.label}
            </Link>
          ))}
          <ButtonLink href="/contact" className="btn-primary !py-2">
            Book a Consultation
          </ButtonLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          className="-mr-2 p-2 md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[55] bg-ink/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
          />
        )}
        {open && (
          <motion.div
            key="drawer"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-y-0 right-0 z-[56] flex w-[86%] max-w-sm flex-col bg-ivory px-6 pb-8 pt-4 text-ink shadow-2xl md:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="flex h-12 items-center justify-between">
              <Logo logo={logo} name={agencyName} />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2 p-2"
                autoFocus
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-6 flex flex-1 flex-col">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + index * 0.05, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`block border-b border-ink/10 py-4 font-serif text-2xl ${
                      isActive(link.href) ? 'text-bronze-700' : 'text-ink'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <ButtonLink href="/contact" className="btn-primary">
              Book a Consultation
            </ButtonLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
