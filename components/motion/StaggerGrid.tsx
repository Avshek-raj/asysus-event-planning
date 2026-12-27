'use client';

import { motion, type Variants } from 'motion/react';
import { createContext, useContext, type ReactNode, type RefObject } from 'react';
import { EASE } from './ease';
import { useTurn } from './useTurn';

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 56, scale: 0.94 },
  show: (delay: number) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, delay, ease: EASE } }),
};

const photoVariants: Variants = {
  hidden: { scale: 1.25 },
  show: (delay: number) => ({ scale: 1, transition: { duration: 1.6, delay, ease: EASE } }),
};

/** Passes an item's delay to its photo, so both start together. */
const DelayContext = createContext(0);

const items = { div: motion.div, li: motion.li, article: motion.article, figure: motion.figure };

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'ol' | 'dl';
}

/** Container for StaggerItems. */
export function StaggerGrid({ children, className, as: Tag = 'div' }: StaggerGridProps) {
  return <Tag className={className}>{children}</Tag>;
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: keyof typeof items;
}

/** Rises into place when scrolled into view, one item after another. `as` keeps the HTML valid (li inside ul…). */
export function StaggerItem({ children, className, as = 'div' }: StaggerItemProps) {
  const [ref, delay] = useTurn<HTMLElement>();
  const Tag = items[as];
  return (
    <Tag
      ref={ref as RefObject<never>}
      className={className}
      variants={itemVariants}
      custom={delay ?? 0}
      initial="hidden"
      animate={delay === null ? 'hidden' : 'show'}
    >
      <DelayContext.Provider value={delay ?? 0}>{children}</DelayContext.Provider>
    </Tag>
  );
}

/** Put around a photo inside a StaggerItem: it settles from a close-up as the item appears. */
export function PhotoZoom({ children }: { children: ReactNode }) {
  const delay = useContext(DelayContext);
  return (
    <motion.div className="absolute inset-0" variants={photoVariants} custom={delay}>
      {children}
    </motion.div>
  );
}
