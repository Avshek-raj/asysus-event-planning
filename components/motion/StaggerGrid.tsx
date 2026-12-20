'use client';

import { motion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './ease';

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const containers = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl };
const items = { div: motion.div, li: motion.li, article: motion.article, figure: motion.figure };

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  as?: keyof typeof containers;
}

/** Container: reveals its StaggerItem children one after another (0.08s apart) on scroll. */
export function StaggerGrid({ children, className, as = 'div' }: StaggerGridProps) {
  const Tag = containers[as];
  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Tag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: keyof typeof items;
}

/** Child of StaggerGrid. Use `as` to keep valid HTML (li inside ul, figure, article…). */
export function StaggerItem({ children, className, as = 'div' }: StaggerItemProps) {
  const Tag = items[as];
  return (
    <Tag className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}
