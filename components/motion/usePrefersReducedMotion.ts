'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

/** Like motion's useReducedMotion, but false until mounted, so the first render matches the server's HTML. */
export function usePrefersReducedMotion(): boolean {
  const preference = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(Boolean(preference)), [preference]);
  return reduced;
}
