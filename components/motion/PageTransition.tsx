'use client';

import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { EASE } from './ease';

// The very first page load is rendered fully visible (good for SEO and loading speed).
// Only later, client-side navigations get the fade and slide.
let isFirstLoad = true;

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [skipInitial] = useState(isFirstLoad);

  useEffect(() => {
    isFirstLoad = false;
  }, []);

  // Never touch the admin Studio.
  if (pathname?.startsWith('/studio')) return <>{children}</>;

  return (
    <motion.div
      initial={skipInitial ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
