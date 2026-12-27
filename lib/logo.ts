import { urlFor } from '@/sanity/lib/image';
import { hasPhoto } from './photos';
import { findContent } from './trim';
import type { LogoImage, SiteImages, SiteLogo } from './types';

/** Logos are drawn at most 64px tall, so this stays sharp on high-density screens. */
const LOGO_HEIGHT = 240;

/** Blank margins around the logo are cut off, so it fills the height it is given. */
async function logoUrl(image: LogoImage): Promise<string> {
  const content = await findContent(image);
  const url = content ? urlFor(image).rect(content.left, content.top, content.width, content.height) : urlFor(image);
  return url.height(LOGO_HEIGHT).fit('max').auto('format').url();
}

/**
 * The logo uploaded in the Studio, for light and dark backgrounds, or null to show the agency name as text.
 * With no light version uploaded, the main logo is turned white, or, if it has a solid
 * background, placed on a white panel.
 */
export async function resolveLogo({ logo, logoLight }: SiteImages): Promise<SiteLogo | null> {
  if (!hasPhoto(logo)) return null;
  const src = await logoUrl(logo);
  return {
    src,
    onDark: hasPhoto(logoLight)
      ? { src: await logoUrl(logoLight), treatment: 'none' }
      : { src, treatment: (logo as LogoImage).isOpaque ? 'panel' : 'white' },
  };
}

/** Browser tab icon, if one is uploaded. */
export function resolveIcon({ browserIcon }: SiteImages): string | undefined {
  return hasPhoto(browserIcon) ? urlFor(browserIcon).width(256).height(256).fit('crop').format('png').url() : undefined;
}
