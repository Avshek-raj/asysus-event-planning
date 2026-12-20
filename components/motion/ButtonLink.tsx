'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { EASE } from './ease';

const MotionLink = motion.create(Link);

interface ButtonLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab with safe rel attributes (use for WhatsApp links). */
  external?: boolean;
}

const hover = { scale: 1.02 };
const tap = { scale: 0.98 };
const transition = { duration: 0.2, ease: EASE };

/** A link styled as a button (pass the .btn-* classes) with crisp hover and tap feedback. */
export default function ButtonLink({ href, className, children, external = false }: ButtonLinkProps) {
  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        whileHover={hover}
        whileTap={tap}
        transition={transition}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <MotionLink href={href} className={className} whileHover={hover} whileTap={tap} transition={transition}>
      {children}
    </MotionLink>
  );
}
