'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/** Drifts a photo gently inside its frame while the page scrolls. The frame must hide its overflow. */
export default function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={ref} className="absolute inset-0">
      {/* Taller than the frame, so the drift never uncovers an edge. */}
      <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={reduced ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
