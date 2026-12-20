'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './ease';

/** Slow, subtle zoom-out for the hero background (1.06 → 1). */
export function KenBurns({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{ duration: 3, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const tags = { div: motion.div, h1: motion.h1, p: motion.p };

interface HeroItemProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: keyof typeof tags;
}

/** Fades up on page load. Give each hero element a slightly larger delay to sequence them. */
export function HeroItem({ children, className, delay = 0, as = 'div' }: HeroItemProps) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
