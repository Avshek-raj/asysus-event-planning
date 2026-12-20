import { sanityFetch } from '@/sanity/lib/client';
import {
  allEventsQuery,
  eventBySlugQuery,
  eventSlugsQuery,
  featuredEventsQuery,
  settingsQuery,
} from '@/sanity/lib/queries';
import { fallbackEvents, fallbackSettings } from './fallback';
import type { EventDiary, SiteSettings } from './types';

/** Settings from Sanity, with any empty field filled in from the built-in defaults. */
export async function getSettings(): Promise<SiteSettings> {
  const remote = await sanityFetch<Partial<SiteSettings> | null>(settingsQuery, {}, null);
  const merged: SiteSettings = { ...fallbackSettings };
  if (!remote) return merged;

  const target = merged as unknown as Record<string, unknown>;
  for (const key of Object.keys(fallbackSettings) as (keyof SiteSettings)[]) {
    const value = remote[key];
    const isEmpty = value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
    if (!isEmpty) target[key] = value;
  }
  return merged;
}

export async function getAllEvents(): Promise<EventDiary[]> {
  const events = await sanityFetch<EventDiary[]>(allEventsQuery, {}, []);
  return events.length ? events : fallbackEvents;
}

export async function getFeaturedEvents(): Promise<EventDiary[]> {
  const events = await sanityFetch<EventDiary[]>(featuredEventsQuery, {}, []);
  return events.length ? events : fallbackEvents.slice(0, 3);
}

export async function getEventBySlug(slug: string): Promise<EventDiary | null> {
  const event = await sanityFetch<EventDiary | null>(eventBySlugQuery, { slug }, null);
  if (event) return event;
  // Only serve sample events when the CMS has no real events yet.
  const all = await getAllEvents();
  return all.find((item) => item.slug === slug && item.isSample) ?? null;
}

export async function getEventSlugs(): Promise<string[]> {
  const slugs = await sanityFetch<string[]>(eventSlugsQuery, {}, []);
  return slugs.length ? slugs : fallbackEvents.map((event) => event.slug);
}
