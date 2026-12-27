import type { SiteLogo } from '@/lib/types';

interface LogoProps {
  logo: SiteLogo;
  /** Used as the image description, so the logo still reads as the agency name. */
  name: string;
  /** True on dark backgrounds, which use the light version. */
  onDark?: boolean;
  /** Set the height here; the width follows the logo's shape. */
  className?: string;
}

const TREATMENTS = {
  none: '',
  white: 'brightness-0 invert',
  panel: 'rounded bg-white p-1',
} as const;

export default function Logo({ logo, name, onDark = false, className = 'h-10' }: LogoProps) {
  const { src, treatment } = onDark ? logo.onDark : { src: logo.src, treatment: 'none' as const };
  // A plain <img>: the file is already small, and its shape depends on what was uploaded.
  return <img src={src} alt={name} className={`w-auto max-w-[12rem] object-contain object-left ${TREATMENTS[treatment]} ${className}`} />;
}
