import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/motion/MotionProvider';
import ChromeGate from '@/components/ChromeGate';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { getSettings, getSiteImages } from '@/lib/data';
import { resolveIcon, resolveLogo } from '@/lib/logo';
import { SITE_URL } from '@/lib/utils';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const [settings, images] = await Promise.all([getSettings(), getSiteImages()]);
  const icon = resolveIcon(images);
  const description = `${settings.agencyName}: wedding planning, floral and stage décor, and corporate events in Kathmandu, Nepal. ${settings.tagline}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${settings.agencyName} | Wedding & Event Planners in Kathmandu`,
      template: `%s | ${settings.agencyName}`,
    },
    description,
    icons: icon ? { icon, apple: icon } : undefined,
    openGraph: {
      type: 'website',
      siteName: settings.agencyName,
      title: `${settings.agencyName} | Wedding & Event Planners in Kathmandu`,
      description,
      locale: 'en_NP',
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAF8F5',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, images] = await Promise.all([getSettings(), getSiteImages()]);
  const logo = await resolveLogo(images);

  return (
    // data-scroll-behavior: new pages open at the top at once. Gliding up there would play every scroll animation on the way.
    <html lang="en" data-scroll-behavior="smooth" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <MotionProvider>
        <ChromeGate>
          <Navbar agencyName={settings.agencyName} logo={logo} />
        </ChromeGate>
        <main>{children}</main>
        <ChromeGate>
          <Footer settings={settings} logo={logo} />
          <WhatsAppFloat whatsappNumber={settings.whatsappNumber} agencyName={settings.agencyName} />
        </ChromeGate>
        </MotionProvider>
      </body>
    </html>
  );
}
