'use client';

import { useInView } from 'motion/react';
import { useEffect, useRef, useState, type RefObject } from 'react';

const GAP = 0.14;
const MAX_WAIT = 1.4;

/** When the next item may start, in seconds. Shared, so everything on screen takes turns. */
let nextStart = 0;

/**
 * Reveals items one by one: each gets a turn when it scrolls into view, slightly after the one before it.
 * Returns the delay to use, or null while the item is still waiting off screen.
 */
export function useTurn<T extends Element>(): [RefObject<T | null>, number | null] {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [delay, setDelay] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    const now = performance.now() / 1000;
    const start = Math.min(Math.max(now, nextStart), now + MAX_WAIT);
    nextStart = start + GAP;
    setDelay(start - now);
  }, [inView]);

  return [ref, delay];
}
