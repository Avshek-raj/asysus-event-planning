import type { EventCategory } from './types';

interface LookbookSlot {
  field: string;
  title: string;
  description: string;
  /** Which event photos are shown alongside this card's own photos when it is opened. */
  related: { category?: EventCategory; tag?: string };
}

/** The fixed Services lookbook cards. Each has its own upload box in "Website Images" in the Studio. */
export const LOOKBOOK_SLOTS = [
  {
    field: 'lookbookWedding',
    title: 'Wedding Functions',
    description: 'A considered design story connecting every ceremony, celebration and reception.',
    related: { category: 'Wedding' },
  },
  {
    field: 'lookbookStage',
    title: 'Floral & Stage Decor',
    description: 'Reception stages and floral backdrops shaped around your venue, colours and celebration.',
    related: { tag: 'Stage' },
  },
  {
    field: 'lookbookMandap',
    title: 'Mandap Styling',
    description: 'Thoughtful ceremony mandaps that bring fresh florals and family traditions together.',
    related: { tag: 'Mandap' },
  },
  {
    field: 'lookbookMehendi',
    title: 'Mehendi & Haldi',
    description: 'Colourful canopies, marigolds and relaxed seating for joyful daytime functions.',
    related: { tag: 'Haldi & Mehendi' },
  },
  {
    field: 'lookbookEntrance',
    title: 'Wedding Entrances',
    description: 'A warm first impression, from floral arches to a fully styled guest arrival.',
    related: { tag: 'Entrance' },
  },
  {
    field: 'lookbookCorporate',
    title: 'Corporate Setups',
    description: 'Polished stages, branded entrances and lighting for launches, galas and company events.',
    related: { tag: 'Corporate' },
  },
] as const satisfies readonly LookbookSlot[];

export type LookbookField = (typeof LOOKBOOK_SLOTS)[number]['field'];
