import { createClient } from 'next-sanity';
import { apiVersion, dataset, hasSanity, isStaticExport, projectId } from '../env';

export const client = hasSanity
  ? createClient({ projectId, dataset, apiVersion, useCdn: true })
  : null;

/**
 * Fetch from Sanity with ISR caching (pages refresh at most every 60 seconds).
 * If Sanity is not configured, is empty, or errors, the provided fallback is returned
 * so the site never shows a broken page.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown>,
  fallback: T,
): Promise<T> {
  if (!client) return fallback;
  try {
    const data = await client.fetch<T>(query, params, { next: { revalidate: 60 } });
    return data ?? fallback;
  } catch (error) {
    // A static build is published as is, so fail it and keep the last good site online
    // instead of replacing real content with the samples.
    if (isStaticExport) throw error;
    console.error('[sanity] Fetch failed, using fallback content:', error);
    return fallback;
  }
}
