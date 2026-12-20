'use client';

import { MotionConfig } from 'motion/react';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/**
 * Makes every animation respect the visitor's "reduce motion" setting.
 * The /studio admin is left completely untouched.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/studio')) return <>{children}</>;
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
