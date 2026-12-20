'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Hides the public site chrome (nav, footer, WhatsApp button) inside the /studio admin. */
export default function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/studio')) return null;
  return <>{children}</>;
}
