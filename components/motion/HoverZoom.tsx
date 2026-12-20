'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from './ease';

/** Gently scales a photo (1.03) on hover. Place inside an overflow-hidden, relatively positioned frame. */
export default function HoverZoom({ children, className = 'absolute inset-0' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: EASE }}>
      {children}
    </motion.div>
  );
}
