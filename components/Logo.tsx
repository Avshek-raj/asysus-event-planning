import type { SiteLogo } from '@/lib/types';

interface LogoProps {
  /** Null until one is uploaded in the Studio; the name is shown as text instead. */
  logo: SiteLogo | null;
  /** The agency name: the text shown without a logo, and the image description with one. */
  name: string;
  /** True on dark backgrounds, which use the light version. */
  onDark?: boolean;
  /** Logo height; the width follows the logo's shape. */
  className?: string;
  /** Size of the name when it is shown as text. */
  textClassName?: string;
}

const TREATMENTS = {
  none: '',
  white: 'brightness-0 invert',
  panel: 'rounded bg-white p-1',
} as const;

export default function Logo({ logo, name, onDark = false, className = 'h-12', textClassName = 'text-2xl' }: LogoProps) {
  if (!logo) return <span className={`block font-serif font-semibold tracking-tight ${textClassName}`}>{name}</span>;

  const { src, treatment } = onDark ? logo.onDark : { src: logo.src, treatment: 'none' as const };
  // A plain <img>: the file is already small, and its shape depends on what was uploaded.
  return <img src={src} alt={name} className={`w-auto max-w-[12rem] object-contain object-left ${TREATMENTS[treatment]} ${className}`} />;
}
