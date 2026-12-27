import defaultIcon from '@/assets/icon.png';
import defaultLight from '@/assets/logo-light.png';
import defaultLogo from '@/assets/logo.png';
import { urlFor } from '@/sanity/lib/image';
import { hasPhoto } from './photos';
import type { LogoImage, SiteImages, SiteLogo } from './types';

/** Logos are drawn at most 64px tall, so this stays sharp on high-density screens. */
const LOGO_HEIGHT = 240;

const uploaded = (image: LogoImage) => urlFor(image).height(LOGO_HEIGHT).fit('max').auto('format').url();

/**
 * Picks the logo for light and dark backgrounds. Uploads in the Studio win over the files in /assets.
 * With no light version uploaded, the main logo is turned white, or, if it has a solid
 * background, placed on a white panel.
 */
export function resolveLogo(images: SiteImages): SiteLogo {
  const logo = hasPhoto(images.logo) ? images.logo : null;
  const light = hasPhoto(images.logoLight) ? images.logoLight : null;

  if (!logo) {
    return {
      src: defaultLogo.src,
      onDark: { src: light ? uploaded(light) : defaultLight.src, treatment: 'none' },
    };
  }
  const src = uploaded(logo);
  return {
    src,
    onDark: light ? { src: uploaded(light), treatment: 'none' } : { src, treatment: images.logo?.isOpaque ? 'panel' : 'white' },
  };
}

/** Browser tab icon. A replaced logo without its own icon gets none rather than the old one. */
export function resolveIcon(images: SiteImages): string | undefined {
  if (hasPhoto(images.browserIcon)) return urlFor(images.browserIcon).width(256).height(256).fit('crop').format('png').url();
  return hasPhoto(images.logo) ? undefined : defaultIcon.src;
}
